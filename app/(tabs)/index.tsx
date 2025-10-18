import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, FlatList, Animated, Dimensions } from 'react-native';
import { Video, Heart, MessageCircle, Calendar, Bell, BookOpen, Users } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import NotificationBanner from '@/components/NotificationBanner';


export default function HomeScreen() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slideImages = [
    require('@/assets/images/Screen Shot 2025-10-17 at 8.04.30 PM.png'),
    require('@/assets/images/Screen Shot 2025-10-17 at 8.04.15 PM.png'),
    require('@/assets/images/Screen Shot 2025-10-17 at 8.04.21 PM.png'),
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slideImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const musicAndArts = [
    {
      id: 1,
      title: 'Singers of Praise',
      description: 'Join our worship team in lifting voices in praise',
      thumbnail: require('@/assets/images/Screen Shot 2025-10-07 at 8.41.25 AM.png')
    },
    {
      id: 2,
      title: 'Arts Ministry Team',
      description: 'Express your faith through creative arts',
      thumbnail: { uri: 'https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg' }
    },
    {
      id: 3,
      title: "Children's Music Ministry",
      description: 'Nurturing young hearts through music and worship',
      thumbnail: { uri: 'https://images.pexels.com/photos/8617842/pexels-photo-8617842.jpeg' }
    },
    {
      id: 4,
      title: 'Virtual Choir',
      description: 'Connect and sing together from anywhere',
      thumbnail: { uri: 'https://images.pexels.com/photos/7520390/pexels-photo-7520390.jpeg' }
    },
  ];

  const wednesdayWords = [
    {
      id: 1,
      title: "WEDNESDAY'S WORD",
      date: 'OCTOBER 29, 2025',
      thumbnail: require('@/assets/images/Screen Shot 2025-10-07 at 7.50.16 AM.png')
    },
    {
      id: 2,
      title: "WEDNESDAY'S WORD",
      date: 'OCTOBER 22, 2025',
      thumbnail: require('@/assets/images/Screen Shot 2025-10-07 at 7.50.27 AM.png')
    },
    {
      id: 3,
      title: "WEDNESDAY'S WORD",
      date: 'OCTOBER 15, 2025',
      thumbnail: require('@/assets/images/Screen Shot 2025-10-07 at 7.50.55 AM.png')
    },
  ];


  const givingOptions = [
    {
      id: 1,
      title: 'Online Giving',
      description: 'Secure and convenient digital donations',
      thumbnail: require('@/assets/images/Screen Shot 2025-10-07 at 7.50.55 AM copy copy.png')
    },
    {
      id: 2,
      title: 'No Kid Hungry',
      description: 'Help end childhood hunger in our community',
      thumbnail: { uri: 'https://images.pexels.com/photos/6647021/pexels-photo-6647021.jpeg' }
    },
    {
      id: 3,
      title: 'Donate',
      description: 'Support our church mission and ministries',
      thumbnail: { uri: 'https://images.pexels.com/photos/6646917/pexels-photo-6646917.jpeg' }
    },
    {
      id: 4,
      title: 'Text To Give',
      description: 'Give instantly by sending a text message',
      thumbnail: { uri: 'https://images.pexels.com/photos/4386373/pexels-photo-4386373.jpeg' }
    },
  ];

  const liveServices = [
    {
      id: 1,
      title: 'Sunday Morning Worship',
      date: 'OCTOBER 27, 2025',
      thumbnail: require('@/assets/images/transform.png')
    },
    {
      id: 2,
      title: 'Sunday Morning Worship',
      date: 'NOVEMBER 3, 2025',
      thumbnail: require('@/assets/images/transform.png')
    },
    {
      id: 3,
      title: 'Sunday Morning Worship',
      date: 'NOVEMBER 10, 2025',
      thumbnail: require('@/assets/images/transform.png')
    },
    {
      id: 4,
      title: 'Sunday Morning Worship',
      date: 'NOVEMBER 17, 2025',
      thumbnail: require('@/assets/images/transform.png')
    },
  ];

  const youthPrograms = [
    {
      id: 1,
      title: 'Youth',
      description: 'Keep up-to-date with future events and activities for our Youth.',
      thumbnail: require('@/assets/images/Screen Shot 2025-10-07 at 1.05.31 PM.png')
    },
    {
      id: 2,
      title: 'Family Ministry',
      description: 'Keep close ties with our Family ministry through our events and activities.',
      thumbnail: require('@/assets/images/Screen Shot 2025-10-07 at 1.05.40 PM.png')
    },
    {
      id: 3,
      title: 'Child Development Center',
      description: 'Nurturing growth and learning in a caring environment',
      thumbnail: { uri: 'https://images.pexels.com/photos/8422149/pexels-photo-8422149.jpeg' }
    },
  ];

  const serveMinistryTeams = [
    {
      id: 1,
      title: 'Connect Ministry Team',
      description: 'Welcome and connect people to our church community',
      thumbnail: { uri: 'https://images.pexels.com/photos/3184434/pexels-photo-3184434.jpeg' }
    },
    {
      id: 2,
      title: 'Worship Ministry Team',
      description: 'Lead and support our worship services through music and arts',
      thumbnail: { uri: 'https://images.pexels.com/photos/7552296/pexels-photo-7552296.jpeg' }
    },
    {
      id: 3,
      title: 'Grow Ministry Team',
      description: 'Help others grow in their faith journey',
      thumbnail: { uri: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg' }
    },
    {
      id: 4,
      title: 'Serve Ministry Team',
      description: 'Make a difference through acts of service in our community',
      thumbnail: { uri: 'https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg' }
    },
    {
      id: 5,
      title: 'Give Ministry Team',
      description: 'Support and manage our church giving and stewardship',
      thumbnail: { uri: 'https://images.pexels.com/photos/6646917/pexels-photo-6646917.jpeg' }
    },
  ];

  const sermons = [
    {
      id: 1,
      title: 'The Power of Prayer',
      speaker: 'Pastor Michael Thompson',
      date: 'January 19, 2025',
      duration: '45 min',
      series: 'Foundations of Faith'
    },
    {
      id: 2,
      title: 'Walking in Love',
      speaker: 'Pastor Sarah Mitchell',
      date: 'January 12, 2025',
      duration: '38 min',
      series: 'Foundations of Faith'
    },
  ];

  const events = [
    {
      id: 1,
      title: 'Sunday Worship Service',
      date: 'January 26, 2025',
      time: '10:30 AM - 12:00 PM',
      location: 'Main Sanctuary',
      description: 'Join us for worship, prayer, and fellowship',
      image: 'https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg',
      attendees: 150,
    },
    {
      id: 2,
      title: 'Community Outreach Day',
      date: 'February 2, 2025',
      time: '9:00 AM - 3:00 PM',
      location: 'Various Locations',
      description: 'Serve our local community through various volunteer projects',
      image: 'https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg',
      attendees: 45,
    },
  ];

  const recentPrayers = [
    {
      id: 1,
      request: 'Please pray for healing for my grandmother who is in the hospital.',
      author: 'Sarah M.',
      date: '2 hours ago',
      prayers: 12
    },
    {
      id: 2,
      request: 'Pray for wisdom as I make important career decisions.',
      author: 'Anonymous',
      date: '5 hours ago',
      prayers: 8
    },
  ];

  const ageGroups = [
    { id: 'all', label: 'All Ages' },
    { id: 'nursery', label: '0-3 years' },
    { id: 'preschool', label: '3-5 years' },
    { id: 'elementary', label: '6-12 years' },
  ];

  const programs = [
    {
      id: 1,
      name: 'KidZone (Ages 3-12)',
      time: 'Sunday 10:30 AM',
      ageGroup: 'elementary',
      description: 'Interactive Bible lessons, games, and activities designed for young minds to learn about God\'s love in a fun, engaging environment.',
      image: 'https://images.pexels.com/photos/8613059/pexels-photo-8613059.jpeg',
      features: ['Bible Stories', 'Crafts & Games', 'Music & Worship', 'Snack Time']
    },
    {
      id: 2,
      name: 'Nursery (0-3 years)',
      time: 'Sunday 10:30 AM',
      ageGroup: 'nursery',
      description: 'Safe, loving care for infants and toddlers during service with trained volunteers and age-appropriate activities.',
      image: 'https://images.pexels.com/photos/1620653/pexels-photo-1620653.jpeg',
      features: ['Safe Environment', 'Trained Caregivers', 'Age-Appropriate Toys', 'Diaper Changing']
    },
  ];


  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const month = date.toLocaleDateString('en-US', { month: 'short' });
    const day = date.getDate();
    return { month: month.toUpperCase(), day: day.toString() };
  };

  const scrollX = useRef(new Animated.Value(0)).current;
  const announcementText = "Love one another. As I have loved you, so you must love one another. By this everyone will know that you are my disciples. John 13:34-35.";

  useEffect(() => {
    const animation = Animated.loop(
      Animated.timing(scrollX, {
        toValue: -1000,
        duration: 20000,
        useNativeDriver: true,
      })
    );
    animation.start();
    return () => animation.stop();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Logo Header */}
        <View style={styles.logoHeader}>
          <Image
            source={require('@/assets/images/LOGO-NEW-e1743016701927.png')}
            style={styles.headerLogo}
            resizeMode="contain"
          />
        </View>

        {/* Hero Slideshow */}
        <View style={styles.heroContainer}>
          <Image
            source={slideImages[currentSlide]}
            style={styles.heroImage}
            resizeMode="cover"
          />
          <View style={styles.slideDots}>
            {slideImages.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.dot,
                  index === currentSlide && styles.activeDot,
                ]}
              />
            ))}
          </View>
        </View>

        {/* Scrolling Announcement Bar */}
        <View style={styles.announcementBar}>
          <Animated.View
            style={[
              styles.announcementContent,
              {
                transform: [{ translateX: scrollX }],
              },
            ]}
          >
            <Text style={styles.announcementText}>{announcementText}   •   {announcementText}   •   {announcementText}</Text>
          </Animated.View>
        </View>

        {/* Quick Actions Row */}
        <View style={styles.quickActionsRow}>
          <TouchableOpacity
            style={styles.quickActionCard}
            onPress={() => router.push('/(tabs)/more')}
          >
            <View style={styles.quickActionIconContainer}>
              <Video size={24} color="#0891B2" strokeWidth={2} />
            </View>
            <Text style={styles.quickActionLabel}>VISIT</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickActionCard}
            onPress={() => router.push('/(tabs)/worship')}
          >
            <View style={styles.quickActionIconContainer}>
              <MessageCircle size={24} color="#0891B2" strokeWidth={2} />
            </View>
            <Text style={styles.quickActionLabel}>PRAYER</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickActionCard}
            onPress={() => router.push('/(tabs)/give')}
          >
            <View style={styles.quickActionIconContainer}>
              <Heart size={24} color="#0891B2" strokeWidth={2} />
            </View>
            <Text style={styles.quickActionLabel}>GIVE</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickActionCard}
            onPress={() => {}}
          >
            <View style={styles.quickActionIconContainer}>
              <Bell size={24} color="#0891B2" strokeWidth={2} />
            </View>
            <Text style={styles.quickActionLabel}>NEWS</Text>
          </TouchableOpacity>
        </View>

        {/* Morning Worship Section */}
        <View style={styles.liveServicesSection}>
          <Text style={styles.sectionTitle}>MORNING WORSHIP</Text>
          <FlatList
            data={liveServices}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={styles.carouselContent}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.liveServiceCard}
                onPress={() => router.push('/(tabs)/worship')}
              >
                <Image
                  source={item.thumbnail}
                  style={styles.liveServiceThumbnail}
                  resizeMode="cover"
                />
                <View style={styles.liveServiceOverlay}>
                  <Text style={styles.liveServiceTitle}>{item.title}</Text>
                  <Text style={styles.liveServiceDate}>{item.date}</Text>
                </View>
              </TouchableOpacity>
            )}
          />
        </View>

        {/* Wednesday's Word Preview */}
        <View style={styles.wordsFromPastorSection}>
          <Text style={styles.sectionTitle}>WORDS FROM PASTOR TOM</Text>
          <FlatList
            data={wednesdayWords}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={styles.carouselContent}
            renderItem={({ item }) => (
              <TouchableOpacity style={styles.wordCarouselCard}>
                <Image
                  source={item.thumbnail}
                  style={styles.wordThumbnail}
                  resizeMode="cover"
                />
                <View style={styles.wordOverlay}>
                  <Text style={styles.wordCarouselTitle}>{item.title}</Text>
                  <Text style={styles.wordCarouselDate}>{item.date}</Text>
                </View>
              </TouchableOpacity>
            )}
          />
        </View>

        {/* Music and Arts Carousel */}
        <View style={styles.musicCarouselSection}>
          <Text style={styles.sectionTitle}>MUSIC AND ARTS</Text>
          <FlatList
            data={musicAndArts}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={styles.carouselContent}
            renderItem={({ item }) => (
              <TouchableOpacity style={styles.musicArtsCard}>
                <Image
                  source={item.thumbnail}
                  style={styles.musicArtsThumbnail}
                  resizeMode="cover"
                />
                <View style={styles.musicArtsOverlay}>
                  <Text style={styles.musicArtsTitle}>{item.title}</Text>
                  <Text style={styles.musicArtsDescription}>{item.description}</Text>
                </View>
              </TouchableOpacity>
            )}
          />
        </View>

        {/* Give Section */}
        <View style={styles.giveSection}>
          <Text style={styles.sectionTitle}>GIVE</Text>
          <FlatList
            data={givingOptions}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={styles.carouselContent}
            renderItem={({ item }) => (
              <TouchableOpacity style={styles.giveCard}>
                <Image
                  source={item.thumbnail}
                  style={styles.giveThumbnail}
                  resizeMode="cover"
                />
                <View style={styles.giveOverlay}>
                  <Text style={styles.giveTitle}>{item.title}</Text>
                  <Text style={styles.giveDescription}>{item.description}</Text>
                </View>
              </TouchableOpacity>
            )}
          />
        </View>

        {/* Get Connected Section */}
        <View style={styles.youthSection}>
          <Text style={styles.sectionTitle}>GET CONNECTED</Text>
          <FlatList
            data={youthPrograms}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={styles.carouselContent}
            renderItem={({ item }) => (
              <TouchableOpacity style={styles.youthCard}>
                <Image
                  source={item.thumbnail}
                  style={styles.youthThumbnail}
                  resizeMode="cover"
                />
                <View style={styles.youthOverlay}>
                  <Text style={styles.youthTitle}>{item.title}</Text>
                  <Text style={styles.youthDescription}>{item.description}</Text>
                </View>
              </TouchableOpacity>
            )}
          />
        </View>

        {/* Serve Section */}
        <View style={styles.serveSection}>
          <Text style={styles.sectionTitle}>SERVE</Text>
          <FlatList
            data={serveMinistryTeams}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={styles.carouselContent}
            renderItem={({ item }) => (
              <TouchableOpacity style={styles.serveCard}>
                <Image
                  source={item.thumbnail}
                  style={styles.serveThumbnail}
                  resizeMode="cover"
                />
                <View style={styles.serveOverlay}>
                  <Text style={styles.serveTitle}>{item.title}</Text>
                  <Text style={styles.serveDescription}>{item.description}</Text>
                </View>
              </TouchableOpacity>
            )}
          />
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  announcementBar: {
    backgroundColor: '#3B82F6',
    paddingVertical: 12,
    overflow: 'hidden',
  },
  announcementContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  announcementText: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '500',
    letterSpacing: 0.5,
  },
  logoHeader: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 16,
    paddingHorizontal: 20,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerLogo: {
    width: 250,
    height: 70,
  },
  heroVideoContainer: {
    height: 250,
    backgroundColor: '#FFFFFF',
  },
  musicCarouselSection: {
    marginBottom: 20,
    marginHorizontal: 16,
  },
  carouselContent: {
    paddingLeft: 0,
    paddingRight: 8,
  },
  musicArtsCard: {
    width: 140,
    height: 90,
    marginRight: 8,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  musicArtsThumbnail: {
    width: '100%',
    height: '100%',
  },
  musicArtsOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    padding: 8,
  },
  musicArtsTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 2,
    letterSpacing: 0.3,
  },
  musicArtsDescription: {
    fontSize: 10,
    color: '#E5E7EB',
  },
  giveSection: {
    marginBottom: 20,
    marginHorizontal: 16,
  },
  giveCard: {
    width: 140,
    height: 90,
    marginRight: 8,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  giveThumbnail: {
    width: '100%',
    height: '100%',
  },
  giveOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    padding: 8,
  },
  giveTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 2,
    letterSpacing: 0.3,
  },
  giveDescription: {
    fontSize: 10,
    color: '#E5E7EB',
  },
  liveServicesSection: {
    marginBottom: 20,
    marginHorizontal: 16,
  },
  liveServiceCard: {
    width: 140,
    height: 90,
    marginRight: 8,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  liveServiceThumbnail: {
    width: '100%',
    height: '100%',
  },
  liveServiceOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    padding: 8,
  },
  liveServiceTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 2,
    letterSpacing: 0.3,
  },
  liveServiceDate: {
    fontSize: 10,
    color: '#E5E7EB',
  },
  youthSection: {
    marginBottom: 20,
    marginHorizontal: 16,
  },
  youthCard: {
    width: 140,
    height: 90,
    marginRight: 8,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  youthThumbnail: {
    width: '100%',
    height: '100%',
  },
  youthOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    padding: 8,
  },
  youthTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 2,
    letterSpacing: 0.3,
  },
  youthDescription: {
    fontSize: 10,
    color: '#E5E7EB',
  },
  serveSection: {
    marginBottom: 20,
    marginHorizontal: 16,
  },
  serveCard: {
    width: 140,
    height: 90,
    marginRight: 8,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  serveThumbnail: {
    width: '100%',
    height: '100%',
  },
  serveOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    padding: 8,
  },
  serveTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 2,
    letterSpacing: 0.3,
  },
  serveDescription: {
    fontSize: 10,
    color: '#E5E7EB',
  },
  quickActionsRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 20,
    gap: 12,
  },
  quickActionCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  quickActionIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F0F9FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  quickActionLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#1F2937',
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
  },
  blogPreview: {
    marginHorizontal: 16,
    marginBottom: 20,
  },
  blogCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  blogImage: {
    width: '100%',
    height: 160,
  },
  blogContent: {
    padding: 16,
  },
  blogTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
    fontFamily: 'CrimsonText-Bold',
  },
  blogAuthor: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  blogDate: {
    fontSize: 12,
    color: '#9CA3AF',
    marginBottom: 8,
  },
  blogExcerpt: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
    marginBottom: 12,
  },
  readMoreButton: {
    alignSelf: 'flex-start',
  },
  readMoreText: {
    fontSize: 14,
    color: '#F59E0B',
    fontWeight: '600',
  },
  wordsFromPastorSection: {
    marginBottom: 20,
    marginHorizontal: 16,
  },
  wordCarouselCard: {
    width: 140,
    height: 90,
    marginRight: 8,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  wordThumbnail: {
    width: '100%',
    height: '100%',
  },
  wordOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    padding: 8,
  },
  wordCarouselTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 2,
    letterSpacing: 0.3,
  },
  wordCarouselDate: {
    fontSize: 10,
    color: '#E5E7EB',
  },
  upcomingEventsSection: {
    marginHorizontal: 16,
    marginBottom: 20,
    backgroundColor: '#E5E7EB',
    borderRadius: 12,
    padding: 20,
  },
  upcomingEventsTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0891B2',
    textAlign: 'center',
    marginBottom: 20,
    letterSpacing: 1,
  },
  eventCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    flexDirection: 'row',
  },
  eventDate: {
    width: 60,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1E3A8A',
    borderRadius: 8,
    marginRight: 16,
  },
  eventMonth: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  eventDay: {
    fontSize: 20,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  eventDetails: {
    flex: 1,
    justifyContent: 'center',
  },
  eventTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0891B2',
    marginBottom: 4,
    letterSpacing: 0.5,
  },
  eventTime: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 2,
  },
  eventLocation: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  allEventsButton: {
    borderWidth: 2,
    borderColor: '#FFFFFF',
    backgroundColor: 'transparent',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 4,
    alignItems: 'center',
    marginTop: 8,
  },
  allEventsButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 1,
  },
  eventsSection: {
    marginHorizontal: 16,
    marginBottom: 20,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  eventsImageContainer: {
    position: 'relative',
    height: 400,
  },
  eventsImage: {
    width: '100%',
    height: '100%',
  },
  eventsOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    padding: 30,
  },
  eventsTitle: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#0891B2',
    marginBottom: 20,
    letterSpacing: 2,
  },
  eventsDescription: {
    fontSize: 18,
    color: '#FFFFFF',
    lineHeight: 26,
    marginBottom: 30,
  },
  heroContainer: {
    height: 250,
    position: 'relative',
    overflow: 'hidden',
    marginBottom: 20,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  slideDots: {
    position: 'absolute',
    bottom: 16,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
  },
  activeDot: {
    backgroundColor: '#FFFFFF',
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  missionSection: {
    marginHorizontal: 16,
    marginBottom: 20,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
  },
  missionBackgroundImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
    opacity: 0.3,
  },
  missionOverlay: {
    backgroundColor: 'rgba(59, 130, 246, 0.85)',
    paddingVertical: 40,
    paddingHorizontal: 30,
    alignItems: 'center',
  },
  missionTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    width: '100%',
    justifyContent: 'center',
  },
  missionLine: {
    height: 2,
    backgroundColor: '#FFFFFF',
    width: 60,
    marginHorizontal: 16,
  },
  missionTitle: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 3,
    textAlign: 'center',
  },
  missionText: {
    fontSize: 16,
    color: '#FFFFFF',
    lineHeight: 26,
    textAlign: 'center',
    letterSpacing: 0.3,
  },
  contentTabs: {
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 8,
  },
  tabScrollView: {
    paddingHorizontal: 16,
  },
  contentTab: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginRight: 8,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeContentTab: {
    borderBottomColor: '#F59E0B',
  },
  contentTabText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  activeContentTabText: {
    color: '#F59E0B',
    fontWeight: 'bold',
  },
  tabContent: {
    paddingHorizontal: 16,
  },
  liveInfo: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  liveTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 12,
    fontFamily: 'CrimsonText-Bold',
  },
  liveDescription: {
    fontSize: 16,
    color: '#374151',
    lineHeight: 24,
    marginBottom: 20,
  },
  watchLiveButton: {
    backgroundColor: '#DC2626',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 8,
  },
  watchLiveText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  eventDateBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: '#1E3A8A',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 6,
    alignItems: 'center',
    zIndex: 1,
    minWidth: 50,
  },
  eventImage: {
    width: '100%',
    height: 140,
  },
  eventContent: {
    padding: 16,
  },
  eventDescription: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
    marginBottom: 12,
  },
  eventDetailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  eventDetailText: {
    fontSize: 14,
    color: '#6B7280',
    marginLeft: 8,
  },
  rsvpButton: {
    backgroundColor: '#F59E0B',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  rsvpButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  formSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    marginBottom: 16,
  },
  formHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  formTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginLeft: 8,
    fontFamily: 'CrimsonText-Bold',
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  textInput: {
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
    color: '#1F2937',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  submitButton: {
    backgroundColor: '#F59E0B',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  submittingButton: {
    backgroundColor: '#D97706',
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  recentSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    marginBottom: 16,
  },
  prayerCard: {
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#F59E0B',
  },
  prayerRequest: {
    fontSize: 16,
    color: '#374151',
    lineHeight: 24,
    marginBottom: 12,
  },
  prayerMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  prayerAuthor: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
  },
  prayerDate: {
    fontSize: 14,
    color: '#6B7280',
  },
  prayButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    alignSelf: 'flex-start',
  },
  prayButtonText: {
    fontSize: 14,
    color: '#F59E0B',
    fontWeight: '600',
    marginLeft: 4,
  },
  welcomeSection: {
    marginBottom: 16,
  },
  welcomeOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: '#FEF3C7',
  },
  programCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  programImage: {
    width: '100%',
    height: 160,
  },
  programContent: {
    padding: 16,
  },
  programHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  programName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    flex: 1,
    fontFamily: 'CrimsonText-Bold',
  },
  programTimeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  programDescription: {
    fontSize: 15,
    color: '#374151',
    lineHeight: 22,
    marginBottom: 16,
  },
  featuresContainer: {
    marginBottom: 16,
  },
  featuresTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  featuresList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '50%',
    marginBottom: 4,
  },
  featureText: {
    fontSize: 13,
    color: '#374151',
    marginLeft: 6,
  },
  registerButton: {
    backgroundColor: '#F59E0B',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  registerButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});