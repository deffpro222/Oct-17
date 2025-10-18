import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { Heart, CreditCard, Smartphone, RotateCcw, Info } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function GiveScreen() {
  const [selectedAmount, setSelectedAmount] = useState<string>('');
  const [customAmount, setCustomAmount] = useState<string>('');
  const [selectedFrequency, setSelectedFrequency] = useState<string>('once');
  const [selectedCategory, setSelectedCategory] = useState<string>('tithes');

  const presetAmounts = ['25', '50', '100', '250'];
  
  const frequencies = [
    { value: 'once', label: 'One Time' },
    { value: 'weekly', label: 'Weekly' },
    { value: 'monthly', label: 'Monthly' },
  ];

  const categories = [
    { value: 'tithes', label: 'Tithes & Offerings', description: 'General church support' },
    { value: 'missions', label: 'Missions', description: 'Global outreach programs' },
    { value: 'building', label: 'Building Fund', description: 'Facility improvements' },
    { value: 'youth', label: 'Youth Ministry', description: 'Programs for young people' },
    { value: 'children', label: 'Children\'s Ministry', description: 'KidZone and nursery' },
  ];

  const handleGive = () => {
    const amount = customAmount || selectedAmount;
    if (!amount) {
      Alert.alert('Amount Required', 'Please select or enter a donation amount.');
      return;
    }
    
    Alert.alert(
      'Secure Giving',
      `You will be redirected to our secure payment portal to complete your $${amount} ${selectedFrequency} donation to ${categories.find(c => c.value === selectedCategory)?.label}.`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Continue', onPress: () => {
          console.log('Processing donation:', {
            amount: amount,
            frequency: selectedFrequency,
            category: selectedCategory
          });
          // Here you would integrate with your payment processor
        }}
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Give</Text>
        <Text style={styles.headerSubtitle}>Support God's work through Preston Hollow Church</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Giving Impact Section */}
        <View style={styles.impactSection}>
          <Heart size={32} color="#F59E0B" />
          <Text style={styles.impactTitle}>Your Generosity Makes a Difference</Text>
          <Text style={styles.impactDescription}>
            Every gift helps us serve our community, support families in need, 
            and spread God's love both locally and around the world.
          </Text>
        </View>

        {/* Amount Selection */}
        <View style={styles.section}>
          <View style={styles.sectionContent}>
          <Text style={styles.sectionTitle}>Select Amount</Text>
          
          <View style={styles.amountGrid}>
            {presetAmounts.map((amount) => (
              <TouchableOpacity
                key={amount}
                style={[
                  styles.amountButton,
                  selectedAmount === amount && styles.selectedAmountButton
                ]}
                onPress={() => {
                  setSelectedAmount(amount);
                  setCustomAmount('');
                }}
              >
                <Text style={[
                  styles.amountText,
                  selectedAmount === amount && styles.selectedAmountText
                ]}>
                  ${amount}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.customAmountContainer}>
            <Text style={styles.customAmountLabel}>Or enter custom amount:</Text>
            <View style={styles.customAmountInput}>
              <Text style={styles.dollarSign}>$</Text>
              <TextInput
                style={styles.customInput}
                value={customAmount}
                onChangeText={(text) => {
                  setCustomAmount(text);
                  setSelectedAmount('');
                }}
                placeholder="0.00"
                keyboardType="numeric"
                placeholderTextColor="#9CA3AF"
              />
            </View>
          </View>
          </View>
        </View>

        {/* Frequency Selection */}
        <View style={styles.section}>
          <View style={styles.sectionContent}>
          <Text style={styles.sectionTitle}>Frequency</Text>
          <View style={styles.frequencyContainer}>
            {frequencies.map((freq) => (
              <TouchableOpacity
                key={freq.value}
                style={[
                  styles.frequencyButton,
                  selectedFrequency === freq.value && styles.selectedFrequencyButton
                ]}
                onPress={() => setSelectedFrequency(freq.value)}
              >
                <Text style={[
                  styles.frequencyText,
                  selectedFrequency === freq.value && styles.selectedFrequencyText
                ]}>
                  {freq.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          </View>
        </View>

        {/* Category Selection */}
        <View style={styles.section}>
          <View style={styles.sectionContent}>
          <Text style={styles.sectionTitle}>Donation Category</Text>
          {categories.map((category) => (
            <TouchableOpacity
              key={category.value}
              style={[
                styles.categoryCard,
                selectedCategory === category.value && styles.selectedCategoryCard
              ]}
              onPress={() => setSelectedCategory(category.value)}
            >
              <View style={styles.categoryHeader}>
                <Text style={[
                  styles.categoryTitle,
                  selectedCategory === category.value && styles.selectedCategoryTitle
                ]}>
                  {category.label}
                </Text>
                <View style={[
                  styles.radioButton,
                  selectedCategory === category.value && styles.selectedRadioButton
                ]}>
                  {selectedCategory === category.value && (
                    <View style={styles.radioInner} />
                  )}
                </View>
              </View>
              <Text style={styles.categoryDescription}>{category.description}</Text>
            </TouchableOpacity>
          ))}
          </View>
        </View>

        {/* Text to Give Info */}
        <View style={styles.textGiveSection}>
          <View style={styles.textGiveContent}>
          <View style={styles.textGiveHeader}>
            <Smartphone size={24} color="#1E3A8A" />
            <Text style={styles.textGiveTitle}>Text to Give</Text>
          </View>
          <Text style={styles.textGiveDescription}>
            Send a text with your donation amount to:
          </Text>
          <Text style={styles.textGiveNumber}>(555) 123-GIVE</Text>
          <Text style={styles.textGiveExample}>
            Example: Text "$50" to donate $50
          </Text>
          </View>
        </View>

        {/* Security Info */}
        <View style={styles.securityInfo}>
          <Info size={20} color="#059669" />
          <View style={styles.securityText}>
            <Text style={styles.securityTitle}>Secure & Safe</Text>
            <Text style={styles.securityDescription}>
              All donations are processed through our secure, encrypted payment system. 
              Your information is never stored on our servers.
            </Text>
          </View>
        </View>

        {/* Give Button */}
        <TouchableOpacity style={styles.giveButton} onPress={handleGive}>
          <Heart size={20} color="#FFFFFF" />
          <Text style={styles.giveButtonText}>
            Give ${customAmount || selectedAmount || '0.00'}
          </Text>
        </TouchableOpacity>

        {/* Payment Methods */}
        <View style={styles.paymentMethods}>
          <View style={styles.paymentMethodsContent}>
          <Text style={styles.paymentTitle}>Accepted Payment Methods</Text>
          <View style={styles.paymentIcons}>
            <View style={styles.paymentIcon}>
              <CreditCard size={24} color="#6B7280" />
              <Text style={styles.paymentLabel}>Card</Text>
            </View>
            <View style={styles.paymentIcon}>
              <Text style={styles.paymentBrand}>PayPal</Text>
            </View>
            <View style={styles.paymentIcon}>
              <Text style={styles.paymentBrand}>ACH</Text>
            </View>
          </View>
          </View>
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
  impactSection: {
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#FFFFFF',
    margin: 16,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  impactTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginTop: 12,
    marginBottom: 8,
    textAlign: 'center',
    fontFamily: 'CrimsonText-Bold',
  },
  impactDescription: {
    fontSize: 16,
    color: '#374151',
    textAlign: 'center',
    lineHeight: 24,
  },
  section: {
    backgroundColor: '#E5E7EB',
    borderRadius: 12,
    margin: 16,
    padding: 20,
    marginBottom: 20,
  },
  sectionContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0891B2',
    marginBottom: 16,
    fontFamily: 'CrimsonText-Bold',
    textAlign: 'center',
    letterSpacing: 2,
  },
  amountGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  amountButton: {
    width: '22%',
    aspectRatio: 1,
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedAmountButton: {
    backgroundColor: '#E0F2FE',
    borderColor: '#0891B2',
  },
  amountText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#374151',
  },
  selectedAmountText: {
    color: '#0891B2',
  },
  customAmountContainer: {
    marginTop: 8,
  },
  customAmountLabel: {
    fontSize: 16,
    color: '#374151',
    marginBottom: 8,
  },
  customAmountInput: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    paddingHorizontal: 12,
  },
  dollarSign: {
    fontSize: 18,
    color: '#6B7280',
    marginRight: 4,
  },
  customInput: {
    flex: 1,
    fontSize: 18,
    color: '#1F2937',
    paddingVertical: 12,
  },
  frequencyContainer: {
    flexDirection: 'row',
  },
  frequencyButtons: {
    flexDirection: 'row',
  },
  frequencyButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    marginHorizontal: 4,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedFrequencyButton: {
    backgroundColor: '#E0F2FE',
    borderColor: '#0891B2',
  },
  frequencyText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
  selectedFrequencyText: {
    color: '#0891B2',
  },
  categoryCard: {
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#F9FAFB',
    marginBottom: 12,
  },
  selectedCategoryCard: {
    borderColor: '#0891B2',
    backgroundColor: '#E0F2FE',
  },
  categoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  selectedCategoryTitle: {
    color: '#0891B2',
  },
  categoryDescription: {
    fontSize: 14,
    color: '#6B7280',
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#D1D5DB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedRadioButton: {
    borderColor: '#0891B2',
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#0891B2',
  },
  textGiveSection: {
    backgroundColor: '#E5E7EB',
    borderRadius: 12,
    margin: 16,
    padding: 20,
    marginBottom: 20,
  },
  textGiveContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  textGiveHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  textGiveTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0891B2',
    marginLeft: 8,
    fontFamily: 'CrimsonText-Bold',
    textAlign: 'center',
    letterSpacing: 1,
  },
  textGiveDescription: {
    fontSize: 16,
    color: '#374151',
    marginBottom: 8,
  },
  textGiveNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0891B2',
    textAlign: 'center',
    marginVertical: 8,
  },
  textGiveExample: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  securityInfo: {
    flexDirection: 'row',
    backgroundColor: '#ECFDF5',
    margin: 16,
    marginBottom: 8,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D1FAE5',
  },
  securityText: {
    flex: 1,
    marginLeft: 12,
  },
  securityTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#059669',
    marginBottom: 4,
  },
  securityDescription: {
    fontSize: 14,
    color: '#047857',
    lineHeight: 20,
  },
  giveButton: {
    borderWidth: 2,
    borderColor: '#0891B2',
    backgroundColor: 'transparent',
    marginHorizontal: 16,
    marginVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  giveButtonText: {
    color: '#0891B2',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 8,
    letterSpacing: 1,
  },
  paymentMethods: {
    backgroundColor: '#E5E7EB',
    borderRadius: 12,
    margin: 16,
    padding: 20,
  },
  paymentMethodsContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  paymentTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0891B2',
    marginBottom: 12,
    textAlign: 'center',
    fontFamily: 'CrimsonText-Bold',
    letterSpacing: 1,
  },
  paymentIcons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  paymentIcon: {
    alignItems: 'center',
  },
  paymentLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },
  paymentBrand: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#6B7280',
  },
});