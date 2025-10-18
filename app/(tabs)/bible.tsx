import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Modal, FlatList, Alert } from 'react-native';
import { BookOpen, Search, Bookmark, Settings, ChevronLeft, ChevronRight, Heart, Share, X, Plus, Minus } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { storage, StorageKeys } from '@/utils/storage';

interface BibleVerse {
  verse: number;
  text: string;
}

interface BibleBook {
  name: string;
  chapters: number;
  testament: 'Old' | 'New';
}

interface Bookmark {
  book: string;
  chapter: number;
  verse: number;
  text: string;
  date: string;
}

export default function BibleScreen() {
  const [selectedBook, setSelectedBook] = useState('John');
  const [selectedChapter, setSelectedChapter] = useState(1);
  const [currentVerses, setCurrentVerses] = useState<BibleVerse[]>([]);
  const [bookModalVisible, setBookModalVisible] = useState(false);
  const [chapterModalVisible, setChapterModalVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [fontSize, setFontSize] = useState(16);
  const [settingsVisible, setSettingsVisible] = useState(false);
  const [bookmarksVisible, setBookmarksVisible] = useState(false);
  const [selectedTestament, setSelectedTestament] = useState<'Old' | 'New' | 'All'>('All');

  const bibleBooks: BibleBook[] = [
    // Old Testament
    { name: 'Genesis', chapters: 50, testament: 'Old' },
    { name: 'Exodus', chapters: 40, testament: 'Old' },
    { name: 'Leviticus', chapters: 27, testament: 'Old' },
    { name: 'Numbers', chapters: 36, testament: 'Old' },
    { name: 'Deuteronomy', chapters: 34, testament: 'Old' },
    { name: 'Joshua', chapters: 24, testament: 'Old' },
    { name: 'Judges', chapters: 21, testament: 'Old' },
    { name: 'Ruth', chapters: 4, testament: 'Old' },
    { name: '1 Samuel', chapters: 31, testament: 'Old' },
    { name: '2 Samuel', chapters: 24, testament: 'Old' },
    { name: '1 Kings', chapters: 22, testament: 'Old' },
    { name: '2 Kings', chapters: 25, testament: 'Old' },
    { name: 'Psalms', chapters: 150, testament: 'Old' },
    { name: 'Proverbs', chapters: 31, testament: 'Old' },
    { name: 'Ecclesiastes', chapters: 12, testament: 'Old' },
    { name: 'Isaiah', chapters: 66, testament: 'Old' },
    // New Testament
    { name: 'Matthew', chapters: 28, testament: 'New' },
    { name: 'Mark', chapters: 16, testament: 'New' },
    { name: 'Luke', chapters: 24, testament: 'New' },
    { name: 'John', chapters: 21, testament: 'New' },
    { name: 'Acts', chapters: 28, testament: 'New' },
    { name: 'Romans', chapters: 16, testament: 'New' },
    { name: '1 Corinthians', chapters: 16, testament: 'New' },
    { name: '2 Corinthians', chapters: 13, testament: 'New' },
    { name: 'Galatians', chapters: 6, testament: 'New' },
    { name: 'Ephesians', chapters: 6, testament: 'New' },
    { name: 'Philippians', chapters: 4, testament: 'New' },
    { name: 'Colossians', chapters: 4, testament: 'New' },
    { name: '1 Thessalonians', chapters: 5, testament: 'New' },
    { name: '2 Thessalonians', chapters: 3, testament: 'New' },
    { name: '1 Timothy', chapters: 6, testament: 'New' },
    { name: '2 Timothy', chapters: 4, testament: 'New' },
    { name: 'Titus', chapters: 3, testament: 'New' },
    { name: 'Hebrews', chapters: 13, testament: 'New' },
    { name: 'James', chapters: 5, testament: 'New' },
    { name: '1 Peter', chapters: 5, testament: 'New' },
    { name: '2 Peter', chapters: 3, testament: 'New' },
    { name: '1 John', chapters: 5, testament: 'New' },
    { name: '2 John', chapters: 1, testament: 'New' },
    { name: '3 John', chapters: 1, testament: 'New' },
    { name: 'Jude', chapters: 1, testament: 'New' },
    { name: 'Revelation', chapters: 22, testament: 'New' },
  ];

  // Sample Bible content - In a real app, this would come from an API or local database
  const sampleVerses: { [key: string]: BibleVerse[] } = {
    'John-1': [
      { verse: 1, text: 'In the beginning was the Word, and the Word was with God, and the Word was God.' },
      { verse: 2, text: 'He was with God in the beginning.' },
      { verse: 3, text: 'Through him all things were made; without him nothing was made that has been made.' },
      { verse: 4, text: 'In him was life, and that life was the light of all mankind.' },
      { verse: 5, text: 'The light shines in the darkness, and the darkness has not overcome it.' },
      { verse: 6, text: 'There was a man sent from God whose name was John.' },
      { verse: 7, text: 'He came as a witness to testify concerning that light, so that through him all might believe.' },
      { verse: 8, text: 'He himself was not the light; he came only as a witness to the light.' },
      { verse: 9, text: 'The true light that gives light to everyone was coming into the world.' },
      { verse: 10, text: 'He was in the world, and though the world was made through him, the world did not recognize him.' },
    ],
    'John-3': [
      { verse: 16, text: 'For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.' },
      { verse: 17, text: 'For God did not send his Son into the world to condemn the world, but to save the world through him.' },
    ],
    'Psalms-23': [
      { verse: 1, text: 'The Lord is my shepherd, I lack nothing.' },
      { verse: 2, text: 'He makes me lie down in green pastures, he leads me beside quiet waters,' },
      { verse: 3, text: 'he refreshes my soul. He guides me along the right paths for his name\'s sake.' },
      { verse: 4, text: 'Even though I walk through the darkest valley, I will fear no evil, for you are with me; your rod and your staff, they comfort me.' },
      { verse: 5, text: 'You prepare a table before me in the presence of my enemies. You anoint my head with oil; my cup overflows.' },
      { verse: 6, text: 'Surely your goodness and love will follow me all the days of my life, and I will dwell in the house of the Lord forever.' },
    ],
  };

  useEffect(() => {
    loadBookmarks();
    loadChapter();
  }, [selectedBook, selectedChapter]);

  const loadBookmarks = async () => {
    const saved = await storage.getItem<Bookmark[]>('bible_bookmarks');
    if (saved) {
      setBookmarks(saved);
    }
  };

  const loadChapter = () => {
    const key = `${selectedBook}-${selectedChapter}`;
    const verses = sampleVerses[key] || [
      { verse: 1, text: 'Chapter content would be loaded from Bible API or database.' },
      { verse: 2, text: 'This is sample content for demonstration purposes.' },
    ];
    setCurrentVerses(verses);
  };

  const saveBookmark = async (verse: BibleVerse) => {
    const bookmark: Bookmark = {
      book: selectedBook,
      chapter: selectedChapter,
      verse: verse.verse,
      text: verse.text,
      date: new Date().toISOString(),
    };

    const newBookmarks = [...bookmarks, bookmark];
    setBookmarks(newBookmarks);
    await storage.setItem('bible_bookmarks', newBookmarks);
    
    Alert.alert('Bookmark Saved', `${selectedBook} ${selectedChapter}:${verse.verse} has been bookmarked.`);
  };

  const removeBookmark = async (bookmarkToRemove: Bookmark) => {
    const newBookmarks = bookmarks.filter(b => 
      !(b.book === bookmarkToRemove.book && 
        b.chapter === bookmarkToRemove.chapter && 
        b.verse === bookmarkToRemove.verse)
    );
    setBookmarks(newBookmarks);
    await storage.setItem('bible_bookmarks', newBookmarks);
  };

  const navigateChapter = (direction: 'prev' | 'next') => {
    const currentBook = bibleBooks.find(b => b.name === selectedBook);
    if (!currentBook) return;

    if (direction === 'next') {
      if (selectedChapter < currentBook.chapters) {
        setSelectedChapter(selectedChapter + 1);
      } else {
        // Move to next book
        const currentIndex = bibleBooks.findIndex(b => b.name === selectedBook);
        if (currentIndex < bibleBooks.length - 1) {
          setSelectedBook(bibleBooks[currentIndex + 1].name);
          setSelectedChapter(1);
        }
      }
    } else {
      if (selectedChapter > 1) {
        setSelectedChapter(selectedChapter - 1);
      } else {
        // Move to previous book
        const currentIndex = bibleBooks.findIndex(b => b.name === selectedBook);
        if (currentIndex > 0) {
          const prevBook = bibleBooks[currentIndex - 1];
          setSelectedBook(prevBook.name);
          setSelectedChapter(prevBook.chapters);
        }
      }
    }
  };

  const filteredBooks = bibleBooks.filter(book => {
    if (selectedTestament === 'All') return true;
    return book.testament === selectedTestament;
  });

  const currentBook = bibleBooks.find(b => b.name === selectedBook);
  const chapters = currentBook ? Array.from({ length: currentBook.chapters }, (_, i) => i + 1) : [];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => setBookModalVisible(true)} style={styles.headerButton}>
          <Text style={styles.headerTitle}>{selectedBook}</Text>
        </TouchableOpacity>
        
        <TouchableOpacity onPress={() => setChapterModalVisible(true)} style={styles.headerButton}>
          <Text style={styles.headerChapter}>Chapter {selectedChapter}</Text>
        </TouchableOpacity>

        <View style={styles.headerActions}>
          <TouchableOpacity onPress={() => setBookmarksVisible(true)} style={styles.iconButton}>
            <Bookmark size={24} color="#1E3A8A" />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setSettingsVisible(true)} style={styles.iconButton}>
            <Settings size={24} color="#1E3A8A" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Navigation */}
      <View style={styles.navigation}>
        <TouchableOpacity 
          onPress={() => navigateChapter('prev')} 
          style={styles.navButton}
        >
          <ChevronLeft size={20} color="#6B7280" />
          <Text style={styles.navText}>Previous</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          onPress={() => navigateChapter('next')} 
          style={styles.navButton}
        >
          <Text style={styles.navText}>Next</Text>
          <ChevronRight size={20} color="#6B7280" />
        </TouchableOpacity>
      </View>

      {/* Bible Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.chapterHeader}>
          <Text style={styles.chapterTitle}>{selectedBook} {selectedChapter}</Text>
        </View>

        {currentVerses.map((verse) => (
          <TouchableOpacity
            key={verse.verse}
            style={styles.verseContainer}
            onLongPress={() => saveBookmark(verse)}
          >
            <Text style={styles.verseNumber}>{verse.verse}</Text>
            <Text style={[styles.verseText, { fontSize }]}>{verse.text}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Book Selection Modal */}
      <Modal visible={bookModalVisible} animationType="slide" presentationStyle="pageSheet">
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Select Book</Text>
            <TouchableOpacity onPress={() => setBookModalVisible(false)}>
              <X size={24} color="#6B7280" />
            </TouchableOpacity>
          </View>

          <View style={styles.testamentTabs}>
            {['All', 'Old', 'New'].map((testament) => (
              <TouchableOpacity
                key={testament}
                style={[
                  styles.testamentTab,
                  selectedTestament === testament && styles.activeTestamentTab
                ]}
                onPress={() => setSelectedTestament(testament as 'Old' | 'New' | 'All')}
              >
                <Text style={[
                  styles.testamentTabText,
                  selectedTestament === testament && styles.activeTestamentTabText
                ]}>
                  {testament} Testament
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <FlatList
            data={filteredBooks}
            keyExtractor={(item) => item.name}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[
                  styles.bookItem,
                  selectedBook === item.name && styles.selectedBookItem
                ]}
                onPress={() => {
                  setSelectedBook(item.name);
                  setSelectedChapter(1);
                  setBookModalVisible(false);
                }}
              >
                <Text style={[
                  styles.bookName,
                  selectedBook === item.name && styles.selectedBookName
                ]}>
                  {item.name}
                </Text>
                <Text style={styles.bookChapters}>{item.chapters} chapters</Text>
              </TouchableOpacity>
            )}
          />
        </SafeAreaView>
      </Modal>

      {/* Chapter Selection Modal */}
      <Modal visible={chapterModalVisible} animationType="slide" presentationStyle="pageSheet">
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>{selectedBook} - Select Chapter</Text>
            <TouchableOpacity onPress={() => setChapterModalVisible(false)}>
              <X size={24} color="#6B7280" />
            </TouchableOpacity>
          </View>

          <FlatList
            data={chapters}
            numColumns={5}
            keyExtractor={(item) => item.toString()}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[
                  styles.chapterItem,
                  selectedChapter === item && styles.selectedChapterItem
                ]}
                onPress={() => {
                  setSelectedChapter(item);
                  setChapterModalVisible(false);
                }}
              >
                <Text style={[
                  styles.chapterNumber,
                  selectedChapter === item && styles.selectedChapterNumber
                ]}>
                  {item}
                </Text>
              </TouchableOpacity>
            )}
          />
        </SafeAreaView>
      </Modal>

      {/* Bookmarks Modal */}
      <Modal visible={bookmarksVisible} animationType="slide" presentationStyle="pageSheet">
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Bookmarks</Text>
            <TouchableOpacity onPress={() => setBookmarksVisible(false)}>
              <X size={24} color="#6B7280" />
            </TouchableOpacity>
          </View>

          {bookmarks.length === 0 ? (
            <View style={styles.emptyState}>
              <Bookmark size={48} color="#D1D5DB" />
              <Text style={styles.emptyStateText}>No bookmarks yet</Text>
              <Text style={styles.emptyStateSubtext}>Long press on any verse to bookmark it</Text>
            </View>
          ) : (
            <FlatList
              data={bookmarks}
              keyExtractor={(item, index) => `${item.book}-${item.chapter}-${item.verse}-${index}`}
              renderItem={({ item }) => (
                <View style={styles.bookmarkItem}>
                  <TouchableOpacity
                    style={styles.bookmarkContent}
                    onPress={() => {
                      setSelectedBook(item.book);
                      setSelectedChapter(item.chapter);
                      setBookmarksVisible(false);
                    }}
                  >
                    <Text style={styles.bookmarkReference}>
                      {item.book} {item.chapter}:{item.verse}
                    </Text>
                    <Text style={styles.bookmarkText} numberOfLines={2}>
                      {item.text}
                    </Text>
                    <Text style={styles.bookmarkDate}>
                      {new Date(item.date).toLocaleDateString()}
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => removeBookmark(item)}
                    style={styles.removeBookmark}
                  >
                    <X size={20} color="#EF4444" />
                  </TouchableOpacity>
                </View>
              )}
            />
          )}
        </SafeAreaView>
      </Modal>

      {/* Settings Modal */}
      <Modal visible={settingsVisible} animationType="slide" presentationStyle="pageSheet">
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Bible Settings</Text>
            <TouchableOpacity onPress={() => setSettingsVisible(false)}>
              <X size={24} color="#6B7280" />
            </TouchableOpacity>
          </View>

          <View style={styles.settingsContent}>
            <View style={styles.settingItem}>
              <Text style={styles.settingLabel}>Font Size</Text>
              <View style={styles.fontSizeControls}>
                <TouchableOpacity
                  onPress={() => setFontSize(Math.max(12, fontSize - 2))}
                  style={styles.fontButton}
                >
                  <Minus size={20} color="#6B7280" />
                </TouchableOpacity>
                <Text style={styles.fontSizeText}>{fontSize}px</Text>
                <TouchableOpacity
                  onPress={() => setFontSize(Math.min(24, fontSize + 2))}
                  style={styles.fontButton}
                >
                  <Plus size={20} color="#6B7280" />
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.settingItem}>
              <Text style={styles.settingLabel}>Sample Text</Text>
              <Text style={[styles.sampleText, { fontSize }]}>
                For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.
              </Text>
            </View>
          </View>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerButton: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0891B2',
    fontFamily: 'CrimsonText-Bold',
  },
  headerChapter: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    padding: 8,
    marginLeft: 8,
  },
  navigation: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  navButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
  },
  navText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
    marginHorizontal: 4,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  chapterHeader: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  chapterTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    fontFamily: 'CrimsonText-Bold',
  },
  verseContainer: {
    flexDirection: 'row',
    paddingVertical: 8,
    paddingHorizontal: 4,
    marginBottom: 4,
  },
  verseNumber: {
    fontSize: 12,
    color: '#0891B2',
    fontWeight: 'bold',
    marginRight: 12,
    marginTop: 2,
    minWidth: 20,
  },
  verseText: {
    flex: 1,
    lineHeight: 24,
    color: '#374151',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    fontFamily: 'CrimsonText-Bold',
  },
  testamentTabs: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  testamentTab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTestamentTab: {
    borderBottomColor: '#0891B2',
  },
  testamentTabText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  activeTestamentTabText: {
    color: '#0891B2',
    fontWeight: 'bold',
  },
  bookItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  selectedBookItem: {
    backgroundColor: '#E0F2FE',
  },
  bookName: {
    fontSize: 16,
    color: '#1F2937',
    fontWeight: '500',
  },
  selectedBookName: {
    color: '#0891B2',
    fontWeight: 'bold',
  },
  bookChapters: {
    fontSize: 14,
    color: '#6B7280',
  },
  chapterItem: {
    flex: 1,
    aspectRatio: 1,
    margin: 4,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  selectedChapterItem: {
    backgroundColor: '#E0F2FE',
    borderColor: '#0891B2',
  },
  chapterNumber: {
    fontSize: 16,
    color: '#374151',
    fontWeight: '500',
  },
  selectedChapterNumber: {
    color: '#0891B2',
    fontWeight: 'bold',
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  emptyStateText: {
    fontSize: 18,
    color: '#6B7280',
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#9CA3AF',
    textAlign: 'center',
  },
  bookmarkItem: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginVertical: 4,
    borderRadius: 8,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 1,
  },
  bookmarkContent: {
    flex: 1,
    padding: 16,
  },
  bookmarkReference: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0891B2',
    marginBottom: 4,
  },
  bookmarkText: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
    marginBottom: 8,
  },
  bookmarkDate: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  removeBookmark: {
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingsContent: {
    padding: 16,
  },
  settingItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 12,
  },
  fontSizeControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fontButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fontSizeText: {
    fontSize: 16,
    color: '#374151',
    fontWeight: '600',
    marginHorizontal: 20,
  },
  sampleText: {
    color: '#374151',
    lineHeight: 24,
    textAlign: 'center',
  },
});