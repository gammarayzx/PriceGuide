import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, Image, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRoute } from '@react-navigation/native';
import { GoogleGenerativeAI } from '@google/generative-ai';
import * as FileSystem from 'expo-file-system/legacy';
import { GEMINI_API_KEY } from '@env';

const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

export default function WizardScreen() {
  const route = useRoute();
  const [messages, setMessages] = useState([{ 
    id: '1', 
    text: 'Wizard online. Gemini active.', 
    sender: 'wizard' 
  }]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (route.params?.imageUri) {
      runIdentification(route.params.imageUri);
    }
  }, [route.params]);

  const runIdentification = async (imageUri) => {
    setLoading(true);
    const msgId = `img-${Date.now()}`;
    setMessages(prev => [...prev, { 
      id: msgId, 
      text: 'Analyzing image...', 
      sender: 'wizard', 
      image: imageUri 
    }]);
    
    try {
      const base64 = await FileSystem.readAsStringAsync(imageUri, { 
        encoding: 'base64' 
      });
      
      // FIXED: Updated model name
      const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
      const prompt = 'Identify this collectible item. What is it? Be specific about name, year, and details.';
      
      const result = await model.generateContent([
        { inlineData: { data: base64, mimeType: 'image/jpeg' } },
        prompt
      ]);
      
      const text = result.response.text();
      setMessages(prev => [...prev, { 
        id: `result-${Date.now()}`, 
        text: text, 
        sender: 'wizard' 
      }]);
      
    } catch (e) {
      setMessages(prev => [...prev, { 
        id: `error-${Date.now()}`, 
        text: `Error: ${e.message}`, 
        sender: 'wizard' 
      }]);
      console.log('Full error:', e);
    }
    setLoading(false);
  };

  return (
    <LinearGradient colors={['#000000', '#0a0a0a']} style={{ flex: 1 }}>
      <View style={{ 
        paddingTop: 60, 
        paddingBottom: 20, 
        alignItems: 'center', 
        borderBottomWidth: 1, 
        borderBottomColor: '#00FFFF' 
      }}>
        <Text style={{ 
          fontSize: 28, 
          fontWeight: '900', 
          color: '#00FFFF', 
          letterSpacing: 4 
        }}>
          WIZARD
        </Text>
      </View>
      
      <ScrollView 
        style={{ flex: 1, paddingHorizontal: 16 }} 
        contentContainerStyle={{ paddingVertical: 20 }}
      >
        {messages.map((msg) => (
          <View key={msg.id} style={{ marginBottom: 12 }}>
            {msg.image && (
              <Image 
                source={{ uri: msg.image }} 
                style={{ 
                  width: 200, 
                  height: 200, 
                  borderRadius: 12, 
                  borderWidth: 2, 
                  borderColor: '#00FFFF', 
                  alignSelf: 'center', 
                  marginBottom: 10 
                }} 
              />
            )}
            <View style={{ 
              maxWidth: '85%', 
              padding: 14, 
              borderRadius: 16, 
              marginBottom: 12, 
              alignSelf: 'flex-start', 
              backgroundColor: 'rgba(0, 255, 255, 0.1)', 
              borderWidth: 1, 
              borderColor: 'rgba(0, 255, 255, 0.3)' 
            }}>
              <Text style={{ color: '#00FFFF', fontSize: 15, lineHeight: 22 }}>
                {msg.text}
              </Text>
            </View>
          </View>
        ))}
        {loading && (
          <ActivityIndicator 
            size="large" 
            color="#00FFFF" 
            style={{ margin: 20 }} 
          />
        )}
      </ScrollView>
    </LinearGradient>
  );
}