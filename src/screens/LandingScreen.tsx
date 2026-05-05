import React, { useState } from 'react';
import {
  Alert,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  pick,
  isErrorWithCode,
  errorCodes,
  keepLocalCopy,
} from '@react-native-documents/picker';
import { DocumentViewer, PickedDoc } from '../components/DocumentViewer';
import { AdvancedDocumentViewer } from '../components/AdvancedDocumentViewer';
import { THEME } from '../theme';

const bgImage = require('../assets/back.png');

const DOCX_MIME =
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document';

export function LandingScreen(): React.JSX.Element {
  const [selectedDoc, setSelectedDoc] = useState<PickedDoc | null>(null);
  const [advancedMode, setAdvancedMode] = useState(false);

  const handleUpload = async () => {
    try {
      const [file] = await pick({
        type: [DOCX_MIME],
        allowMultiSelection: false,
      });

      let localUri = file.uri;
      if (!localUri.startsWith('file://')) {
        const [copy] = await keepLocalCopy({
          files: [{ uri: file.uri, fileName: file.name ?? 'document.docx' }],
          destination: 'cachesDirectory',
        });
        if (copy.status !== 'success') {
          Alert.alert('Error', 'Could not access the selected file.');
          return;
        }
        localUri = copy.localUri;
      }

      setSelectedDoc({ uri: localUri, name: file.name });
    } catch (err) {
      if (isErrorWithCode(err) && err.code === errorCodes.OPERATION_CANCELED) {
        return;
      }
      Alert.alert('Error', 'Could not open file picker.');
    }
  };

  if (selectedDoc) {
    return advancedMode ? (
      <AdvancedDocumentViewer
        doc={selectedDoc}
        onClose={() => setSelectedDoc(null)}
      />
    ) : (
      <DocumentViewer doc={selectedDoc} onClose={() => setSelectedDoc(null)} />
    );
  }

  return (
    <ImageBackground source={bgImage} style={styles.bg} resizeMode="cover">
      {/* Subtle dark overlay to ensure contrast without killing the photo */}
      <View style={styles.scrim} />

      <View style={styles.inner}>

        {/* ── Top wordmark ── */}
        <View style={styles.wordmarkRow}>
          <View style={styles.wordmarkDiamond} />
          <Text style={styles.wordmark}>ARCMOBWORD</Text>
        </View>

        {/* ── Hero block — anchored to the glowing archway ── */}
        <View style={styles.heroBlock}>
          <Text style={styles.heroEyebrow}>Document Viewer</Text>
          <Text style={styles.heroTitle}>Read your{'\n'}documents{'\n'}anywhere.</Text>
          <View style={styles.heroDivider} />
          <Text style={styles.heroSub}>
            Open Word documents with full formatting, tables, and images — on the go.
          </Text>
        </View>

        {/* ── Actions ── */}
        <View style={styles.actionsBlock}>

          {/* Advanced mode toggle */}
          <TouchableOpacity
            style={styles.toggleRow}
            activeOpacity={0.7}
            onPress={() => setAdvancedMode(v => !v)}
            accessibilityLabel="Advanced Document mode — renders tables and images"
            accessibilityRole="checkbox"
            accessibilityState={{ checked: advancedMode }}>
            <View style={[styles.toggle, advancedMode && styles.toggleActive]}>
              <View style={[styles.toggleKnob, advancedMode && styles.toggleKnobActive]} />
            </View>
            <View style={styles.toggleLabels}>
              <Text style={styles.toggleTitle}>Advanced rendering</Text>
              <Text style={styles.toggleSub}>Tables, images & full layout</Text>
            </View>
          </TouchableOpacity>

          {/* Upload CTA */}
          <TouchableOpacity
            style={styles.uploadBtn}
            activeOpacity={0.85}
            onPress={handleUpload}
            accessibilityLabel="Upload a Word document"
            accessibilityRole="button">
            <View style={styles.uploadBtnInner}>
              <Text style={styles.uploadIcon}>↑</Text>
              <Text style={styles.uploadText}>Open Document</Text>
            </View>
          </TouchableOpacity>

          <Text style={styles.hint}>Supports .docx format · Max 10 MB</Text>
        </View>

      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    backgroundColor: THEME.bgDeep,
  },
  scrim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(5, 8, 16, 0.55)',
  },
  inner: {
    flex: 1,
    paddingHorizontal: 28,
    paddingTop: 56,
    paddingBottom: 44,
    justifyContent: 'space-between',
  },

  // ── Wordmark ──
  wordmarkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  wordmarkDiamond: {
    width: 8,
    height: 8,
    backgroundColor: THEME.primary,
    transform: [{ rotate: '45deg' }],
  },
  wordmark: {
    fontSize: 11,
    fontWeight: '700',
    color: THEME.primary,
    letterSpacing: 4,
  },

  // ── Hero ──
  heroBlock: {
    paddingBottom: 8,
  },
  heroEyebrow: {
    fontSize: 11,
    fontWeight: '600',
    color: THEME.accent,
    letterSpacing: 3,
    textTransform: 'uppercase',
    marginBottom: 14,
  },
  heroTitle: {
    fontSize: 42,
    fontWeight: '300',
    color: THEME.text,
    lineHeight: 50,
    letterSpacing: -0.5,
  },
  heroDivider: {
    width: 48,
    height: 1,
    backgroundColor: THEME.primary,
    marginTop: 20,
    marginBottom: 16,
    opacity: 0.7,
  },
  heroSub: {
    fontSize: 14,
    color: THEME.textSoft,
    lineHeight: 22,
    maxWidth: 260,
  },

  // ── Actions ──
  actionsBlock: {
    gap: 18,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 2,
  },
  toggle: {
    width: 44,
    height: 26,
    borderRadius: 13,
    backgroundColor: THEME.card,
    borderWidth: 1,
    borderColor: THEME.border,
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  toggleActive: {
    backgroundColor: THEME.primaryDim,
    borderColor: THEME.primary,
  },
  toggleKnob: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: THEME.muted,
    alignSelf: 'flex-start',
  },
  toggleKnobActive: {
    backgroundColor: THEME.primary,
    alignSelf: 'flex-end',
  },
  toggleLabels: {
    gap: 2,
  },
  toggleTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: THEME.text,
  },
  toggleSub: {
    fontSize: 12,
    color: THEME.muted,
  },
  uploadBtn: {
    borderRadius: THEME.radius.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: THEME.borderLight,
    backgroundColor: THEME.primaryDim,
  },
  uploadBtnInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 18,
  },
  uploadIcon: {
    fontSize: 18,
    color: THEME.primary,
    fontWeight: '300',
  },
  uploadText: {
    fontSize: 15,
    fontWeight: '600',
    color: THEME.primary,
    letterSpacing: 0.8,
  },
  hint: {
    textAlign: 'center',
    fontSize: 11,
    color: THEME.muted,
    letterSpacing: 0.3,
  },
});
