import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Image
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '../context/AuthContext';

const ProfileScreen = () => {
  const { user, updateUser, logout } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    name: user?.name || '',
    age: user?.age?.toString() || '',
    classGrade: user?.classGrade || ''
  });

  const handleEdit = () => {
    setIsEditing(true);
    setEditData({
      name: user.name,
      age: user.age.toString(),
      classGrade: user.classGrade
    });
  };

  const handleSave = async () => {
    // Validate the form
    if (!editData.name.trim()) {
      Alert.alert('Error', 'Name cannot be empty');
      return;
    }
    if (!editData.age || isNaN(parseInt(editData.age))) {
      Alert.alert('Error', 'Please enter a valid age');
      return;
    }
    if (!editData.classGrade.trim()) {
      Alert.alert('Error', 'Class/Grade cannot be empty');
      return;
    }

    const result = await updateUser({
      name: editData.name.trim(),
      age: parseInt(editData.age),
      classGrade: editData.classGrade.trim()
    });

    if (result.success) {
      setIsEditing(false);
      Alert.alert('Success', 'Profile updated successfully!');
    } else {
      Alert.alert('Error', result.error || 'Failed to update profile');
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditData({
      name: user.name,
      age: user.age.toString(),
      classGrade: user.classGrade
    });
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: logout
        }
      ]
    );
  };

  const handleInputChange = (field, value) => {
    setEditData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <LinearGradient
      colors={['#0a192f', '#112240']}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.header}>
          <Text style={styles.title}>My Profile</Text>
          <Text style={styles.subtitle}>Manage your account information</Text>
        </View>

        <View style={styles.profileCard}>
          {/* Profile Picture */}
          <View style={styles.profilePictureContainer}>
            <View style={styles.profilePicture}>
              <Text style={styles.profilePictureText}>
                {user?.name?.charAt(0)?.toUpperCase() || 'U'}
              </Text>
            </View>
          </View>

          {/* Profile Information */}
          <View style={styles.infoContainer}>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Full Name</Text>
              {isEditing ? (
                <TextInput
                  style={styles.infoInput}
                  value={editData.name}
                  onChangeText={(value) => handleInputChange('name', value)}
                  placeholder="Enter your name"
                  placeholderTextColor="#8892b0"
                />
              ) : (
                <Text style={styles.infoValue}>{user?.name || 'Not set'}</Text>
              )}
            </View>

            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Age</Text>
              {isEditing ? (
                <TextInput
                  style={styles.infoInput}
                  value={editData.age}
                  onChangeText={(value) => handleInputChange('age', value)}
                  placeholder="Enter your age"
                  placeholderTextColor="#8892b0"
                  keyboardType="numeric"
                />
              ) : (
                <Text style={styles.infoValue}>{user?.age || 'Not set'}</Text>
              )}
            </View>

            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Class/Grade</Text>
              {isEditing ? (
                <TextInput
                  style={styles.infoInput}
                  value={editData.classGrade}
                  onChangeText={(value) => handleInputChange('classGrade', value)}
                  placeholder="Enter your class/grade"
                  placeholderTextColor="#8892b0"
                />
              ) : (
                <Text style={styles.infoValue}>{user?.classGrade || 'Not set'}</Text>
              )}
            </View>

            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Member Since</Text>
              <Text style={styles.infoValue}>
                {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Unknown'}
              </Text>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.buttonContainer}>
            {isEditing ? (
              <View style={styles.editButtons}>
                <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                  <Text style={styles.saveButtonText}>Save Changes</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <TouchableOpacity style={styles.editButton} onPress={handleEdit}>
                <Text style={styles.editButtonText}>Edit Profile</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutButtonText}>Logout</Text>
        </TouchableOpacity>

        {/* App Info */}
        <View style={styles.appInfo}>
          <Text style={styles.appInfoText}>Dyslexic Learning App v1.0.0</Text>
          <Text style={styles.appInfoText}>Designed for better learning experiences</Text>
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 10,
    fontFamily: 'Arial',
  },
  subtitle: {
    fontSize: 16,
    color: '#8892b0',
    fontFamily: 'Arial',
  },
  profileCard: {
    backgroundColor: '#112240',
    borderRadius: 16,
    padding: 24,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#233554',
  },
  profilePictureContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  profilePicture: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#64ffda',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#64ffda',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10,
  },
  profilePictureText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#0a192f',
    fontFamily: 'Arial',
  },
  infoContainer: {
    marginBottom: 24,
  },
  infoItem: {
    marginBottom: 20,
  },
  infoLabel: {
    fontSize: 16,
    color: '#8892b0',
    marginBottom: 8,
    fontFamily: 'Arial',
    fontWeight: '600',
  },
  infoValue: {
    fontSize: 18,
    color: '#ffffff',
    fontFamily: 'Arial',
  },
  infoInput: {
    backgroundColor: '#0a192f',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#ffffff',
    borderWidth: 1,
    borderColor: '#64ffda',
    fontFamily: 'Arial',
  },
  buttonContainer: {
    marginBottom: 20,
  },
  editButton: {
    backgroundColor: '#64ffda',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  editButtonText: {
    color: '#0a192f',
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: 'Arial',
  },
  editButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  saveButton: {
    backgroundColor: '#64ffda',
    borderRadius: 12,
    padding: 16,
    flex: 1,
    marginRight: 10,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#0a192f',
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: 'Arial',
  },
  cancelButton: {
    backgroundColor: '#ff6b6b',
    borderRadius: 12,
    padding: 16,
    flex: 1,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: 'Arial',
  },
  logoutButton: {
    backgroundColor: '#ff6b6b',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 20,
  },
  logoutButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: 'Arial',
  },
  appInfo: {
    alignItems: 'center',
    marginTop: 20,
  },
  appInfoText: {
    color: '#8892b0',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 5,
    fontFamily: 'Arial',
  },
});

export default ProfileScreen;
