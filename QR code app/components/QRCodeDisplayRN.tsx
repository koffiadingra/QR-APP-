import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Share,
} from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { Contact } from '../types/contact';
import { createSecureVCard } from '../utils/security';

interface QRCodeDisplayProps {
  contact: Contact;
  onClose: () => void;
}

const { width } = Dimensions.get('window');
const QR_SIZE = Math.min(width * 0.7, 300);

export function QRCodeDisplayRN({ contact, onClose }: QRCodeDisplayProps) {
  const vCard = createSecureVCard({
    firstName: contact.firstName,
    lastName: contact.lastName,
    email: contact.email,
    phone: contact.phone,
    company: contact.company,
    position: contact.position,
    website: contact.website,
  });

  if (!vCard) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorTitle}>❌ Erreur</Text>
        <Text style={styles.errorText}>
          Impossible de générer le QR Code
        </Text>
        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
          <Text style={styles.closeButtonText}>Fermer</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const shareLink = `https://sharecontact.app/?contact=${encodeURIComponent(vCard)}`;

  const handleShareLink = async () => {
    try {
      await Share.share({
        message: shareLink,
      });
    } catch (error) {
      // Best-effort sharing: ignore if user cancels.
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>QR Code</Text>
        <TouchableOpacity onPress={onClose}>
          <Text style={styles.closeIcon}>✕</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.info}>
        <Text style={styles.contactName}>
          {contact.firstName} {contact.lastName}
        </Text>
        {contact.company && (
          <Text style={styles.contactDetail}>{contact.company}</Text>
        )}
      </View>

      <View style={styles.qrContainer}>
        <QRCode value={vCard} size={QR_SIZE} backgroundColor="white" />
      </View>

      <View style={styles.instructions}>
        <Text style={styles.instructionsTitle}>📱 Comment scanner ?</Text>
        <Text style={styles.instructionsText}>
          1. Ouvrez l'appareil photo de votre téléphone{'\n'}
          2. Pointez vers le QR Code{'\n'}
          3. Appuyez sur la notification pour ajouter le contact
        </Text>
      </View>

      <View style={styles.securityBadge}>
        <Text style={styles.securityText}>🔒 Partage sécurisé</Text>
      </View>

      <View style={styles.linkSection}>
        <Text style={styles.linkTitle}>🔗 Partage à distance</Text>
        <Text style={styles.linkText} selectable numberOfLines={2}>
          {shareLink}
        </Text>
        <TouchableOpacity style={styles.linkButton} onPress={handleShareLink}>
          <Text style={styles.linkButtonText}>Partager le lien</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.closeButton} onPress={onClose}>
        <Text style={styles.closeButtonText}>Fermer</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
  },
  closeIcon: {
    fontSize: 24,
    color: '#6B7280',
  },
  info: {
    alignItems: 'center',
    marginBottom: 24,
  },
  contactName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  contactDetail: {
    fontSize: 14,
    color: '#6B7280',
  },
  qrContainer: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    marginBottom: 24,
  },
  instructions: {
    backgroundColor: '#EEF2FF',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
  },
  instructionsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4F46E5',
    marginBottom: 8,
  },
  instructionsText: {
    fontSize: 13,
    color: '#6B7280',
    lineHeight: 20,
  },
  securityBadge: {
    alignItems: 'center',
    marginBottom: 16,
  },
  securityText: {
    fontSize: 12,
    color: '#10B981',
    fontWeight: '500',
  },
  linkSection: {
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: 16,
  },
  linkTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  linkText: {
    fontSize: 12,
    color: '#4B5563',
    marginBottom: 10,
  },
  linkButton: {
    backgroundColor: '#111827',
    paddingVertical: 10,
    borderRadius: 6,
    alignItems: 'center',
  },
  linkButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  errorTitle: {
    fontSize: 24,
    textAlign: 'center',
    marginBottom: 16,
  },
  errorText: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 24,
  },
  closeButton: {
    backgroundColor: '#4F46E5',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});




