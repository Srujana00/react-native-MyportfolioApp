import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Linking } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import styles from './styles';

const pages = [
  {
    title: '👋 Welcome',
    content: (
      <>
        <Text style={styles.name}>Bangaru Srujana</Text>
        <Text style={styles.link} onPress={() => Linking.openURL('mailto:bangarusrujana901@gmail.com')}>
          📧 Email: bangarusrujana901@gmail.com
        </Text>
        <Text style={styles.link} onPress={() => Linking.openURL('tel:9704907435')}>
          📞 Phone: 9704907435
        </Text>
        <Text style={styles.link} onPress={() => Linking.openURL('https://github.com/Srujana00')}>
          💻 GitHub: github.com/Srujana00
        </Text>

        <Text style={styles.sectionTitle}>Career Objective</Text>
        <Text style={styles.text}>
          Motivated and proactive <Text style={{ fontWeight: 'bold' }}>B. Tech</Text> graduate in Computer Science and Engineering with hands-on experience
          in web and mobile app development. 
          {/* Currently pursuing <Text style={{ fontWeight: 'bold' }}>M. Tech</Text> */}
          Seeking a position that allows me to
          leverage my skills in React and React Native while applying my passion for software development.
        </Text>
      </>
    ),
  },
  {
    title: '🎓 Education',
    content: (
      <Text style={styles.text}>
        {/* • <Text style={{ fontWeight: 'bold', color: '#b9069cff' }}>M. Tech (CSE)</Text> – Anurag University (Ongoing, CGPA: 8.0, Expected 2026){'\n'} */}
        • <Text style={{ fontWeight: 'bold', color: '#b9069cff' }}>B. Tech (CSE)</Text> – Nalla Narasimha Reddy Group of Institutions, 2023 (CGPA: 7.29){'\n'}
        • <Text style={{ fontWeight: 'bold', color: '#b9069cff' }}>Intermediate (MPC)</Text> – Narayana Junior College, 2019 (CGPA: 7.39){'\n'}
        • <Text style={{ fontWeight: 'bold', color: '#b9069cff' }}>SSC</Text> – Mudra Concept School, 2017 (CGPA: 8.8)
      </Text>
    ),
  },
  {
    title: '💼 Work Experience',
    content: (
      <Text style={styles.text}>
        <Text style={{ fontWeight: 'bold', color: '#b9069cff' }}>Position:</Text> Junior Associate Developer – Arithmancy Info Tech{'\n'}
        <Text style={{ fontWeight: 'bold', color: '#b9069cff' }}>Duration:</Text> 11 Sep 2023 – 31 May 2024{'\n\n'}
        <Text style={{ fontWeight: 'bold' }}>Key Responsibilities:</Text>{'\n'}
        • Developed web apps with React and mobile apps with React Native.{'\n'}
        • Collaborated with teams to integrate APIs and ensure platform efficiency.{'\n'}
        • Strengthened front-end and API integration skills.{'\n\n'}
        <Text style={{ fontWeight: 'bold', color: '#b9069cff' }}>Reason for Leaving:</Text> To explore new growth opportunities.
      </Text>
    ),
  },
  {
    title: '🧠 Technical Skills',
    content: (
      <Text style={styles.text}>
        • <Text style={{ fontWeight: 'bold', color: '#b9069cff' }}>Languages:</Text> C, C++, Python, JavaScript, TypeScript(Basic){'\n'}
        • <Text style={{ fontWeight: 'bold', color: '#b9069cff' }}>Frameworks:</Text> React, React Native{'\n'}
        • <Text style={{ fontWeight: 'bold', color: '#b9069cff' }}>Web:</Text> HTML, CSS, OOP, DSA{'\n'}
        • <Text style={{ fontWeight: 'bold', color: '#b9069cff' }}>Tools:</Text> Postman, API Integration{'\n'}
        • <Text style={{ fontWeight: 'bold', color: '#b9069cff' }}>Databases:</Text> MySQL (Basic){'\n'}
        • <Text style={{ fontWeight: 'bold', color: '#b9069cff' }}>Additional:</Text> Basic Java knowledge
      </Text>
    ),
  },
  {
    title: '💻 Projects',
    content: (
      <View style={{ alignItems: 'center' }}>
        <Text style={styles.text}>
          <Text style={{ fontWeight: 'bold', color: '#b9069cff' }}>1. Information Hiding Secretly Using Image Steganography</Text>
        </Text>
        <Text
          style={styles.link}
          onPress={() => Linking.openURL('https://journals.resaim.com/ijresm/article/view/2494')}
        >
          🔗 View Paper
        </Text>

        <Text style={styles.text}>
          <Text style={{ fontWeight: 'bold', color: '#b9069cff' }}>2. Smart Self Defense System For Women Safety Using IoT</Text>
        </Text>
        <Text
          style={styles.link}
          onPress={() => Linking.openURL('https://journal.ijresm.com/index.php/ijresm/article/view/2737')}
        >
          🔗 View Paper
        </Text>

        <Text style={styles.text}>
          <Text style={{ fontWeight: 'bold', color: '#b9069cff' }}>3. Airline Management System</Text> (Python Tkinter GUI) – For managing airline data efficiently.
        </Text>
      </View>
    ),
  },
  {
    title: '💪 Strengths & Weaknesses',
    content: (
      <Text style={styles.text}>
        <Text style={styles.sectionTitle}>Strengths:</Text>{'\n'}
        • Hardworking and self-motivated{'\n'}
        • Strong confidence in tackling challenges{'\n'}
        • Eager to learn and adapt{'\n\n'}
        <Text style={styles.sectionTitle}>Weaknesses:</Text>{'\n'}
        • Nervous in public speaking (improving through practice)
      </Text>
    ),
  },
  {
    title: '📜 Certifications',
    content: (
      <Text style={styles.text}>
        • <Text style={{ fontWeight: 'bold', color: '#b9069cff' }}>Python Essentials 1</Text> – Cisco Networking Academy{'\n\n'}
        • <Text style={{ fontWeight: 'bold', color: '#b9069cff' }}>Certified Frontend Developer (React)</Text> – HackerRank{'\n'}
        <Text
          style={styles.link}
          onPress={() => Linking.openURL('https://www.hackerrank.com/profile/bangarusrujana91')}
        >
          🔗 View Certificate
        </Text>
      </Text>
    ),
  },
  {
    title: '📞 Contact',
    content: (
      <View style={{ alignItems: 'center' }}>
        <Text style={styles.link} onPress={() => Linking.openURL('mailto:bangarusrujana901@gmail.com')}>
          📧 Email: bangarusrujana901@gmail.com
        </Text>
        <Text style={styles.link} onPress={() => Linking.openURL('tel:9704907435')}>
          📱 Mobile: 9704907435
        </Text>
        <Text style={styles.link} onPress={() => Linking.openURL('https://github.com/Srujana00')}>
          💻 GitHub: github.com/Srujana00
        </Text>
        <Text style={styles.link} onPress={() => Linking.openURL('https://www.hackerrank.com/bangarusrujana91')}>
          🔗 HackerRank: hackerrank.com/bangarusrujana91
        </Text>
      </View>
    ),
  },
];

const App = () => {
  const [page, setPage] = useState(0);

  const nextPage = () => {
    if (page < pages.length - 1) setPage(page + 1);
  };
  const prevPage = () => {
    if (page > 0) setPage(page - 1);
  };

  return (
    <LinearGradient colors={['#e96af0ff', '#edc2eaff']} style={styles.gradient}>
      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <Text style={styles.title}>{pages[page].title}</Text>
          {pages[page].content}
        </ScrollView>
      </View>

      <View style={styles.footer}>
        <Text style={styles.pageIndicator}>
          Page {page + 1} of {pages.length}
        </Text>
        <View style={styles.navButtons}>
          {page > 0 && (
            <TouchableOpacity style={styles.button} onPress={prevPage}>
              <Text style={styles.buttonText}>Previous</Text>
            </TouchableOpacity>
          )}
          {page < pages.length - 1 && (
            <TouchableOpacity style={styles.button} onPress={nextPage}>
              <Text style={styles.buttonText}>Next</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </LinearGradient>
  );
};

export default App;
