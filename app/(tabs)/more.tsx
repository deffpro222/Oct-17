import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Linking } from 'react-native';
import { 
  Calendar, 
  MessageCircle, 
  BookOpen, 
  MapPin, 
  Phone, 
  Mail, 
  ExternalLink,
  Heart,
  Users,
  Music,
  Star,
  Settings,
  ChevronRight
} from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';

export default function MoreScreen() {
  const menuItems = [
    {
      section: 'Engage',
      items: [
        { icon: Calendar, label: 'Events Calendar', description: 'View all upcoming events' },
        { icon: MessageCircle, label: 'Prayer Requests', description: 'Submit a prayer request' },
        { icon: Music, label: 'Music Ministry', description: 'Join choir or orchestra' },
      ]
    },
    {
      section: 'About',
      items: [
        { icon: Users, label: 'Meet Our Team', description: 'Pastors and staff' },
        { icon: Heart, label: 'Wedding Information', description: 'Policies and procedures' },
        { icon: MapPin, label: 'Visit Us', description: 'Location and directions' },
        { icon: Star, label: 'Our Story', description: 'Church history and mission' },
      ]
    },
    {
      section: 'Contact',
      items: [
        { icon: Phone, label: 'Call Us', description: '(214) 555-0123' },
        { icon: Mail, label: 'Email Us', description: 'info@prestonhollowchurch.com' },
        { icon: ExternalLink, label: 'Website', description: 'prestonhollowchurch.com' },
        { icon: Settings, label: 'App Settings', description: 'Notifications and preferences', route: 'settings' },
      ]
    }
  ];

  const socialLinks = [
    { name: 'YouTube', color: '#FF0000', url: 'https://youtube.com/prestonhollowchurch' },
    { name: 'Facebook', color: '#1877F2', url: 'https://facebook.com/prestonhollowchurch' },
    { name: 'Instagram', color: '#E4405F', url: 'https://instagram.com/prestonhollowchurch' },
  ];

  const staffMembers = [
    {
      name: 'Pastor Michael Thompson',
      role: 'Senior Pastor',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg',
      bio: 'Leading our church family with wisdom and compassion for over 15 years.'
    },
    {
      name: 'Pastor Sarah Mitchell',
      role: 'Associate Pastor',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
      bio: 'Passionate about youth ministry and community outreach programs.'
    },
    {
      name: 'David Chen',
      role: 'Music Director',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg',
      bio: 'Creating beautiful worship experiences through music and arts.'
    },
  ];

  const handleLinkPress = (url: string) => {
    Linking.openURL(url);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>More</Text>
        <Text style={styles.headerSubtitle}>Connect, learn, and grow with us</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Church Info Card */}
        <View style={styles.churchCard}>
          <Image
            source={{ uri: 'https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg' }}
            style={styles.churchImage}
            resizeMode="cover"
          />
          <View style={styles.churchInfo}>
            <Text style={styles.churchName}>Preston Hollow Church</Text>
            <Text style={styles.churchMission}>
              Growing in Faith Together
            </Text>
            <View style={styles.churchAddress}>
              <MapPin size={16} color="#6B7280" />
              <Text style={styles.addressText}>123 Preston Hollow Lane, Dallas, TX 75230</Text>
            </View>
          </View>
        </View>

        {/* Menu Sections */}
        {menuItems.map((section, sectionIndex) => (
          <View key={sectionIndex} style={styles.menuSection}>
            <Text style={styles.sectionTitle}>{section.section}</Text>
            {section.items.map((item, itemIndex) => (
              <TouchableOpacity 
                key={itemIndex} 
                style={styles.menuItem}
                onPress={() => {
                  if (item.route) {
                    router.push(`/${item.route}` as any);
                  }
                }}
              >
                <View style={styles.menuItemLeft}>
                  <View style={styles.menuIcon}>
                    <item.icon size={20} color="#1E3A8A" />
                  </View>
                  <View style={styles.menuItemText}>
                    <Text style={styles.menuItemLabel}>{item.label}</Text>
                    <Text style={styles.menuItemDescription}>{item.description}</Text>
                  </View>
                </View>
                {item.route ? (
                  <ChevronRight size={16} color="#9CA3AF" />
                ) : (
                  <ExternalLink size={16} color="#9CA3AF" />
                )}
              </TouchableOpacity>
            ))}
          </View>
        ))}

        {/* Staff Section */}
        <View style={styles.staffSection}>
          <Text style={styles.sectionTitle}>Meet Our Team</Text>
          {staffMembers.map((staff, index) => (
            <View key={index} style={styles.staffCard}>
              <Image
                source={{ uri: staff.image }}
                style={styles.staffImage}
                resizeMode="cover"
              />
              <View style={styles.staffInfo}>
                <Text style={styles.staffName}>{staff.name}</Text>
                <Text style={styles.staffRole}>{staff.role}</Text>
                <Text style={styles.staffBio}>{staff.bio}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Social Media */}
        <View style={styles.socialSection}>
          <Text style={styles.sectionTitle}>Follow Us</Text>
          <View style={styles.socialLinks}>
            {socialLinks.map((social, index) => (
              <TouchableOpacity
                key={index}
                style={[styles.socialButton, { backgroundColor: social.color }]}
                onPress={() => handleLinkPress(social.url)}
              >
                <Text style={styles.socialButtonText}>{social.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Contact Information */}
        <View style={styles.contactCard}>
          <Text style={styles.contactTitle}>Get in Touch</Text>
          <View style={styles.contactInfo}>
            <View style={styles.contactItem}>
              <Phone size={18} color="#1E3A8A" />
              <Text style={styles.contactText}>(214) 555-0123</Text>
            </View>
            <View style={styles.contactItem}>
              <Mail size={18} color="#1E3A8A" />
              <Text style={styles.contactText}>info@prestonhollowchurch.com</Text>
            </View>
            <View style={styles.contactItem}>
              <ExternalLink size={18} color="#1E3A8A" />
              <Text style={styles.contactText}>prestonhollowchurch.com</Text>
            </View>
          </View>
          
          <TouchableOpacity style={styles.generalInquiryButton}>
            <Text style={styles.generalInquiryText}>Send General Inquiry</Text>
          </TouchableOpacity>
        </View>

        {/* Wedding Information */}
        <View style={styles.weddingSection}>
          <Heart size={24} color="#F59E0B" />
          <Text style={styles.weddingTitle}>Wedding Information</Text>
          <Text style={styles.weddingDescription}>
            We'd be honored to celebrate your special day with you. Learn about our 
            wedding policies and how to schedule your ceremony.
          </Text>
          <TouchableOpacity style={styles.weddingButton}>
            <Text style={styles.weddingButtonText}>Download Wedding Packet</Text>
          </TouchableOpacity>
        </View>

        {/* App Information */}
        <View style={styles.appInfo}>
          <Text style={styles.appTitle}>Preston Hollow Church App</Text>
          <Text style={styles.appVersion}>Version 1.0.0</Text>
          <Text style={styles.appDescription}>
            Stay connected with our church family wherever you are. Built with love 
            to help you grow in faith and community.
          </Text>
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
  header: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#0891B2',
    fontFamily: 'CrimsonText-Bold',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 4,
  },
  churchCard: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  churchImage: {
    width: '100%',
    height: 120,
  },
  churchInfo: {
    padding: 16,
  },
  churchName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    fontFamily: 'CrimsonText-Bold',
  },
  churchMission: {
    fontSize: 16,
    color: '#6B7280',
    fontStyle: 'italic',
    marginVertical: 4,
  },
  churchAddress: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  addressText: {
    fontSize: 14,
    color: '#374151',
    marginLeft: 6,
    flex: 1,
  },
  menuSection: {
    backgroundColor: '#E5E7EB',
    borderRadius: 12,
    margin: 16,
    padding: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0891B2',
    marginBottom: 16,
    fontFamily: 'CrimsonText-Bold',
    textAlign: 'center',
    letterSpacing: 2,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 8,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 1,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E0F2FE',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  menuItemText: {
    flex: 1,
  },
  menuItemLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  menuItemDescription: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },
  staffSection: {
    backgroundColor: '#E5E7EB',
    borderRadius: 12,
    margin: 16,
    padding: 20,
    marginBottom: 20,
  },
  staffCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 1,
  },
  staffImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 12,
  },
  staffInfo: {
    flex: 1,
  },
  staffName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    fontFamily: 'CrimsonText-Bold',
  },
  staffRole: {
    fontSize: 14,
    color: '#F59E0B',
    fontWeight: '600',
    marginVertical: 2,
  },
  staffBio: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
  },
  socialSection: {
    backgroundColor: '#E5E7EB',
    borderRadius: 12,
    margin: 16,
    padding: 20,
    marginBottom: 20,
  },
  socialLinks: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  socialButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  socialButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  contactCard: {
    backgroundColor: '#E5E7EB',
    borderRadius: 12,
    margin: 16,
    padding: 20,
    marginBottom: 20,
  },
  contactTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0891B2',
    marginBottom: 16,
    fontFamily: 'CrimsonText-Bold',
    textAlign: 'center',
    letterSpacing: 2,
  },
  contactInfo: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  contactText: {
    fontSize: 16,
    color: '#374151',
    marginLeft: 10,
  },
  generalInquiryButton: {
    borderWidth: 2,
    borderColor: '#0891B2',
    backgroundColor: 'transparent',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  generalInquiryText: {
    color: '#0891B2',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  weddingSection: {
    backgroundColor: '#E5E7EB',
    borderRadius: 12,
    margin: 16,
    padding: 20,
    marginBottom: 20,
    alignItems: 'center',
  },
  weddingTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0891B2',
    marginTop: 8,
    marginBottom: 8,
    fontFamily: 'CrimsonText-Bold',
    textAlign: 'center',
    letterSpacing: 2,
  },
  weddingDescription: {
    fontSize: 16,
    color: '#374151',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 16,
  },
  weddingButton: {
    borderWidth: 2,
    borderColor: '#0891B2',
    backgroundColor: 'transparent',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  weddingButtonText: {
    color: '#0891B2',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  appInfo: {
    backgroundColor: '#F3F4F6',
    margin: 16,
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
  },
  appTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  appVersion: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
  },
  appDescription: {
    fontSize: 14,
    color: '#374151',
    textAlign: 'center',
    lineHeight: 20,
  },
});