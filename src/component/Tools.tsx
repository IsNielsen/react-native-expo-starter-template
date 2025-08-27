import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, FlatList, Alert } from 'react-native';
import { colors, typography, spacing, borderRadius, shadows, commonStyles } from '../styles';

export default function Tools() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('tools');

  const categories = [
    { id: 'tools', name: 'Tools' },
    { id: 'utilities', name: 'Utilities' },
    { id: 'settings', name: 'Settings' },
    { id: 'help', name: 'Help' },
    { id: 'about', name: 'About' },
  ];

  const tools = [
    { id: '1', title: 'Data Export', description: 'Export your data in various formats', icon: '📊' },
    { id: '2', title: 'Backup & Restore', description: 'Manage your data backups', icon: '💾' },
    { id: '3', title: 'User Management', description: 'Manage user accounts and permissions', icon: '👥' },
    { id: '4', title: 'System Logs', description: 'View system activity and logs', icon: '📝' },
    { id: '5', title: 'API Keys', description: 'Manage your API integrations', icon: '🔑' },
    { id: '6', title: 'Notifications', description: 'Configure notification preferences', icon: '🔔' },
  ];

  const utilities = [
    { id: '1', title: 'Data Cleanup', description: 'Clean and optimize your data', icon: '🧹' },
    { id: '2', title: 'Performance Test', description: 'Test system performance', icon: '⚡' },
    { id: '3', title: 'Security Scan', description: 'Check security settings', icon: '🔒' },
    { id: '4', title: 'Cache Management', description: 'Manage application cache', icon: '🗄️' },
  ];

  const renderCategoryItem = ({ item }: { item: { id: string; name: string } }) => (
    <TouchableOpacity
      style={[
        styles.categoryButton,
        selectedCategory === item.id && styles.selectedCategory
      ]}
      onPress={() => setSelectedCategory(item.id)}
    >
      <Text style={[
        styles.categoryText,
        selectedCategory === item.id && styles.selectedCategoryText
      ]}>
        {item.name}
      </Text>
    </TouchableOpacity>
  );

  const renderToolItem = ({ item }: { item: { id: string; title: string; description: string; icon: string } }) => (
    <TouchableOpacity 
      style={styles.toolItem}
      onPress={() => handleToolPress(item.title)}
    >
      <Text style={styles.toolIcon}>{item.icon}</Text>
      <View style={styles.toolContent}>
        <Text style={styles.toolTitle}>{item.title}</Text>
        <Text style={styles.toolDescription}>{item.description}</Text>
      </View>
      <Text style={styles.toolArrow}>›</Text>
    </TouchableOpacity>
  );

  const handleToolPress = (toolName: string) => {
    Alert.alert(
      'Tool Selected',
      `${toolName} tool selected! Add your implementation here.`,
      [{ text: 'OK' }]
    );
  };

  const handleSearch = () => {
    if (searchQuery.trim()) {
      Alert.alert('Search', `Searching for: "${searchQuery}"\nAdd your search logic here.`);
    }
  };

  const getCurrentTools = () => {
    switch (selectedCategory) {
      case 'tools':
        return tools;
      case 'utilities':
        return utilities;
      default:
        return tools;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Tools & Utilities</Text>
      </View>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search tools and utilities..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          onSubmitEditing={handleSearch}
        />
        <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
          <Text style={styles.searchButtonText}>Search</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.categoriesContainer}>
        <FlatList
          data={categories}
          renderItem={renderCategoryItem}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesList}
        />
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {selectedCategory === 'tools' ? 'Available Tools' : 
             selectedCategory === 'utilities' ? 'System Utilities' : 
             selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}
          </Text>
          
          <FlatList
            data={getCurrentTools()}
            renderItem={renderToolItem}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActions}>
            <TouchableOpacity 
              style={styles.quickActionButton}
              onPress={() => Alert.alert('Action', 'Refresh data action triggered!')}
            >
              <Text style={styles.quickActionText}>🔄 Refresh</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.quickActionButton}
              onPress={() => Alert.alert('Action', 'Sync data action triggered!')}
            >
              <Text style={styles.quickActionText}>🔄 Sync</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.quickActionButton}
              onPress={() => Alert.alert('Action', 'Clear cache action triggered!')}
            >
              <Text style={styles.quickActionText}>🗑️ Clear Cache</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>System Information</Text>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>App Version:</Text>
            <Text style={styles.infoValue}>1.0.0</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Last Updated:</Text>
            <Text style={styles.infoValue}>{new Date().toLocaleDateString()}</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Storage Used:</Text>
            <Text style={styles.infoValue}>0 MB</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Memory Usage:</Text>
            <Text style={styles.infoValue}>0%</Text>
          </View>
        </View>

        {/* Getting Started Guide */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Customization Guide</Text>
          <Text style={styles.customizationText}>
            • Replace tool categories with your app's features{'\n'}
            • Add your actual tools and utilities{'\n'}
            • Implement search functionality{'\n'}
            • Connect quick actions to your business logic{'\n'}
            • Update system information with real data
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    paddingTop: 60,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  searchContainer: {
    flexDirection: 'row',
    padding: 20,
    backgroundColor: 'white',
    gap: 10,
  },
  searchInput: {
    flex: 1,
    height: 50,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 25,
    paddingHorizontal: 20,
    backgroundColor: '#f8f8f8',
    fontSize: 16,
  },
  searchButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 25,
    justifyContent: 'center',
  },
  searchButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 14,
  },
  categoriesContainer: {
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  categoriesList: {
    paddingHorizontal: 20,
  },
  categoryButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginRight: 12,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
  },
  selectedCategory: {
    backgroundColor: '#007AFF',
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  selectedCategoryText: {
    color: 'white',
  },
  content: {
    flex: 1,
  },
  section: {
    backgroundColor: 'white',
    marginTop: 20,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  toolItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  toolIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  toolContent: {
    flex: 1,
  },
  toolTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  toolDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 18,
  },
  toolArrow: {
    fontSize: 18,
    color: '#999',
    fontWeight: 'bold',
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickActionButton: {
    flex: 1,
    backgroundColor: '#f8f8f8',
    padding: 15,
    borderRadius: 8,
    marginHorizontal: 5,
    alignItems: 'center',
  },
  quickActionText: {
    fontSize: 14,
    fontWeight: '500',
  },
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  infoLabel: {
    fontSize: 14,
    color: '#666',
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  customizationText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
});
