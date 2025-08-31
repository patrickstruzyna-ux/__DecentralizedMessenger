import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Image, StyleSheet, Text } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { updateProfile } from '../../store/slices/profileSlice';
import { RootState } from '../../store/store';
import { launchImageLibrary } from 'react-native-image-picker';

interface ProfileData {
  username: string;
  bio: string;
  avatar: string;
}

export const ProfileManager: React.FC = () => {
  const dispatch = useDispatch();
  const profile = useSelector((state: RootState) => state.profile);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState<ProfileData>(profile);

  const handleImagePick = async () => {
    const result = await launchImageLibrary({
      mediaType: 'photo',
      quality: 0.8,
    });

    if (result.assets?.[0]?.uri) {
      setFormData({ ...formData, avatar: result.assets[0].uri });
    }
  };

  const handleSave = async () => {
    await dispatch(updateProfile(formData));
    setEditing(false);
  };

  return (
    <View style={styles.container}>
      {editing ? (
        <>
          <TouchableOpacity onPress={handleImagePick}>
            <Image 
              source={{ uri: formData.avatar || 'default_avatar' }}
              style={styles.avatar}
            />
          </TouchableOpacity>
          <TextInput
            value={formData.username}
            onChangeText={(text) => setFormData({ ...formData, username: text })}
            style={styles.input}
            placeholder="Username"
          />
          <TextInput
            value={formData.bio}
            onChangeText={(text) => setFormData({ ...formData, bio: text })}
            style={styles.input}
            placeholder="Bio"
            multiline
          />
          <TouchableOpacity onPress={handleSave} style={styles.button}>
            <Text>Save Profile</Text>
          </TouchableOpacity>
        </>
      ) : (
        <>
          <Image 
            source={{ uri: profile.avatar || 'default_avatar' }}
            style={styles.avatar}
          />
          <Text style={styles.username}>{profile.username}</Text>
          <Text style={styles.bio}>{profile.bio}</Text>
          <TouchableOpacity onPress={() => setEditing(true)} style={styles.button}>
            <Text>Edit Profile</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    alignItems: 'center',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
  },
  input: {
    width: '100%',
    padding: 8,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
  },
  button: {
    padding: 12,
    backgroundColor: '#007AFF',
    borderRadius: 8,
    alignItems: 'center',
  },
  username: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  bio: {
    fontSize: 16,
    color: '#666',
    marginBottom: 16,
  },
});
