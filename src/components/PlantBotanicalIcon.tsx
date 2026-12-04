import React from 'react';
import type { SpeciesId } from '../utils/plantCareEngine';

interface PlantBotanicalIconProps {
  speciesId: SpeciesId;
  className?: string;
}

export const PlantBotanicalIcon: React.FC<PlantBotanicalIconProps> = ({
  speciesId,
  className = 'w-11 h-11',
}) => {
  const renderArtwork = () => {
    switch (speciesId) {
      case 'monstera':
        return (
          <>
            <rect width="48" height="48" rx="12" fill="#ECFDF5" />
            <path d="M24 40V22" stroke="#047857" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M24 10C15 10 10 16 11 24C11.5 29 16 33 24 33C32 33 36.5 29 37 24C38 16 33 10 24 10Z" fill="#059669" />
            <path d="M12 19L19 20.5M12.5 25L19 25.5M36 19L29 20.5M35.5 25L29 25.5" stroke="#ECFDF5" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M24 12V31" stroke="#A7F3D0" strokeWidth="1.4" strokeLinecap="round" />
          </>
        );
      case 'ficus_elastica':
        return (
          <>
            <rect width="48" height="48" rx="12" fill="#F0FDF4" />
            <path d="M24 39V16" stroke="#78350F" strokeWidth="2.2" strokeLinecap="round" />
            <ellipse cx="18" cy="24" rx="7" ry="4.5" transform="rotate(-32 18 24)" fill="#065F46" />
            <ellipse cx="30" cy="21" rx="7" ry="4.5" transform="rotate(28 30 21)" fill="#047857" />
            <ellipse cx="24" cy="13" rx="5.5" ry="3.8" transform="rotate(-8 24 13)" fill="#10B981" />
            <path d="M23 11L25 14" stroke="#F43F5E" strokeWidth="2" strokeLinecap="round" />
          </>
        );
      case 'ficus_lyrata':
        return (
          <>
            <rect width="48" height="48" rx="12" fill="#ECFDF5" />
            <path d="M24 39V16" stroke="#78350F" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M24 10C19 10 17 14 18 18C16 21 15 26 20 29C22 30 26 30 28 29C33 26 32 21 30 18C31 14 29 10 24 10Z" fill="#047857" />
            <path d="M24 12V29M20 18L24 20L28 18M19 24L24 26L29 24" stroke="#A7F3D0" strokeWidth="1.2" strokeLinecap="round" fill="none" />
          </>
        );
      case 'sansevieria':
        return (
          <>
            <rect width="48" height="48" rx="12" fill="#ECFDF5" />
            <path d="M16 38C15 27 15 19 18 11C21 19 21 27 20 38Z" fill="#047857" />
            <path d="M22 38C21 23 22 14 25 8C28 14 29 23 28 38Z" fill="#059669" />
            <path d="M28 38C28 28 29 21 32 14C34 21 34 28 33 38Z" fill="#10B981" />
            <path d="M25 8L27 14M18 11L19.5 16" stroke="#FBBF24" strokeWidth="1.4" strokeLinecap="round" />
            <rect x="13" y="36" width="22" height="4" rx="2" fill="#D97706" />
          </>
        );
      case 'pothos':
      case 'philodendron':
        return (
          <>
            <rect width="48" height="48" rx="12" fill="#F0FDF4" />
            <path d="M14 14C22 16 27 22 33 35" stroke="#059669" strokeWidth="2" strokeLinecap="round" fill="none" />
            <path d="M13 18C9 15 10 10 15 11C18 12 18 16 13 18Z" fill={speciesId === 'philodendron' ? '#047857' : '#10B981'} />
            <path d="M24 22C20 18 22 13 27 15C30 16 29 21 24 22Z" fill="#059669" />
            <path d="M32 32C28 28 31 23 36 25C38 27 37 31 32 32Z" fill={speciesId === 'philodendron' ? '#10B981' : '#34D399'} />
          </>
        );
      case 'calathea':
        return (
          <>
            <rect width="48" height="48" rx="12" fill="#EFF6FF" />
            <ellipse cx="18" cy="24" rx="6.5" ry="11" transform="rotate(-18 18 24)" fill="#065F46" />
            <ellipse cx="29" cy="22" rx="6.5" ry="11" transform="rotate(18 29 22)" fill="#047857" />
            <path d="M16 17L20 20M17 23L21 26M27 16L31 19M26 22L30 25" stroke="#A7F3D0" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M24 38V28" stroke="#9F1239" strokeWidth="2" strokeLinecap="round" />
          </>
        );
      case 'spathiphyllum':
        return (
          <>
            <rect width="48" height="48" rx="12" fill="#F8FAFC" />
            <path d="M13 36C12 27 16 22 21 20C19 27 18 32 16 36Z" fill="#047857" />
            <path d="M35 36C36 27 32 22 27 20C29 27 30 32 32 36Z" fill="#059669" />
            <path d="M24 36V23" stroke="#10B981" strokeWidth="2" />
            <path d="M24 9C18 13 18 21 24 23C30 21 30 13 24 9Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <rect x="23" y="13" width="2" height="7" rx="1" fill="#F59E0B" />
          </>
        );
      case 'anthurium':
        return (
          <>
            <rect width="48" height="48" rx="12" fill="#FFF1F2" />
            <path d="M14 36C14 28 17 24 22 22L18 36Z" fill="#047857" />
            <path d="M34 36C34 28 31 24 26 22L30 36Z" fill="#059669" />
            <path d="M24 36V23" stroke="#059669" strokeWidth="2" />
            <path d="M24 10C18 10 15 15 17 20C19 23 24 25 24 25C24 25 29 23 31 20C33 15 30 10 24 10Z" fill="#E11D48" />
            <rect x="23" y="14" width="2" height="7" rx="1" fill="#FDE047" />
          </>
        );
      case 'zamioculcas':
        return (
          <>
            <rect width="48" height="48" rx="12" fill="#ECFDF5" />
            <path d="M20 38C18 28 17 20 15 12" stroke="#047857" strokeWidth="2.2" strokeLinecap="round" fill="none" />
            <path d="M28 38C29 27 31 19 33 11" stroke="#059669" strokeWidth="2.2" strokeLinecap="round" fill="none" />
            <ellipse cx="14" cy="18" rx="3.5" ry="2.2" transform="rotate(-30 14 18)" fill="#059669" />
            <ellipse cx="19" cy="24" rx="3.5" ry="2.2" transform="rotate(25 19 24)" fill="#047857" />
            <ellipse cx="32" cy="16" rx="3.5" ry="2.2" transform="rotate(30 32 16)" fill="#10B981" />
            <ellipse cx="29" cy="24" rx="3.5" ry="2.2" transform="rotate(-25 29 24)" fill="#059669" />
          </>
        );
      case 'chlorophytum':
        return (
          <>
            <rect width="48" height="48" rx="12" fill="#F0FDF4" />
            <path d="M24 30C18 22 12 20 8 24" stroke="#10B981" strokeWidth="2.4" strokeLinecap="round" fill="none" />
            <path d="M24 30C30 22 36 20 40 24" stroke="#059669" strokeWidth="2.4" strokeLinecap="round" fill="none" />
            <path d="M24 30C21 19 21 13 24 9C27 13 27 19 24 30Z" fill="#ECFDF5" stroke="#059669" strokeWidth="1.8" />
            <path d="M24 30C17 28 13 31 11 36M24 30C31 28 35 31 37 36" stroke="#34D399" strokeWidth="2" strokeLinecap="round" fill="none" />
          </>
        );
      case 'dracaena':
      case 'kentia':
      case 'cycas':
        return (
          <>
            <rect width="48" height="48" rx="12" fill="#ECFDF5" />
            <path d="M24 38V23" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
            <path d="M24 23C17 18 12 19 9 23M24 23C31 18 36 19 39 23M24 23C18 14 14 11 11 11M24 23C30 14 34 11 37 11M24 23V9" stroke="#059669" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          </>
        );
      case 'orchid_phalaenopsis':
        return (
          <>
            <rect width="48" height="48" rx="12" fill="#FDF4FF" />
            <path d="M24 38C24 30 22 22 26 14" stroke="#059669" strokeWidth="2" strokeLinecap="round" fill="none" />
            <ellipse cx="19" cy="35" rx="6" ry="2.8" transform="rotate(-15 19 35)" fill="#047857" />
            <ellipse cx="29" cy="35" rx="6" ry="2.8" transform="rotate(15 29 35)" fill="#059669" />
            <circle cx="22" cy="16" r="4.5" fill="#E879F9" />
            <circle cx="30" cy="16" r="4.5" fill="#D946EF" />
            <circle cx="26" cy="12" r="4" fill="#F0ABFC" />
            <circle cx="26" cy="16" r="2.2" fill="#F59E0B" />
          </>
        );
      case 'aloe_vera':
        return (
          <>
            <rect width="48" height="48" rx="12" fill="#ECFDF5" />
            <path d="M24 37C21 26 21 16 24 9C27 16 27 26 24 37Z" fill="#10B981" />
            <path d="M21 37C15 29 12 21 12 14C16 19 20 28 22 37Z" fill="#059669" />
            <path d="M27 37C33 29 36 21 36 14C32 19 28 28 26 37Z" fill="#047857" />
          </>
        );
      case 'jade_crassula':
        return (
          <>
            <rect width="48" height="48" rx="12" fill="#F0FDF4" />
            <path d="M24 38V24M24 28L17 21M24 26L31 19" stroke="#78350F" strokeWidth="2.6" strokeLinecap="round" />
            <circle cx="15" cy="19" r="4.5" fill="#10B981" />
            <circle cx="24" cy="14" r="5" fill="#059669" />
            <circle cx="32" cy="18" r="4.5" fill="#047857" />
            <circle cx="20" cy="22" r="3.5" fill="#34D399" />
          </>
        );
      case 'lavandula':
        return (
          <>
            <rect width="48" height="48" rx="12" fill="#EEF2FF" />
            <path d="M17 38V20M24 38V14M31 38V21" stroke="#059669" strokeWidth="1.8" strokeLinecap="round" />
            <ellipse cx="17" cy="17" rx="2.8" ry="5" fill="#7C3AED" />
            <ellipse cx="24" cy="13" rx="3.2" ry="6" fill="#6D28D9" />
            <ellipse cx="31" cy="18" rx="2.8" ry="5" fill="#8B5CF6" />
          </>
        );
      case 'geranium':
      case 'petunia':
        return (
          <>
            <rect width="48" height="48" rx="12" fill="#FFF1F2" />
            <path d="M24 38V22" stroke="#059669" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="17" cy="29" r="5" fill="#10B981" />
            <circle cx="31" cy="29" r="5" fill="#059669" />
            <circle cx="24" cy="14" r="4" fill={speciesId === 'petunia' ? '#9333EA' : '#E11D48'} />
            <circle cx="19" cy="18" r="3.5" fill={speciesId === 'petunia' ? '#A855F7' : '#F43F5E'} />
            <circle cx="29" cy="18" r="3.5" fill={speciesId === 'petunia' ? '#C084FC' : '#FB7185'} />
            <circle cx="24" cy="19" r="3.5" fill={speciesId === 'petunia' ? '#7E22CE' : '#E11D48'} />
          </>
        );
      case 'citrus_lemon':
        return (
          <>
            <rect width="48" height="48" rx="12" fill="#FEFCE8" />
            <path d="M24 38V21" stroke="#78350F" strokeWidth="2.4" strokeLinecap="round" />
            <ellipse cx="17" cy="22" rx="6" ry="3.5" transform="rotate(-25 17 22)" fill="#059669" />
            <ellipse cx="31" cy="20" rx="6" ry="3.5" transform="rotate(25 31 20)" fill="#047857" />
            <ellipse cx="22" cy="14" rx="5.5" ry="4.5" fill="#FACC15" stroke="#CA8A04" strokeWidth="1" />
            <circle cx="31" cy="28" r="4.5" fill="#FDE047" stroke="#CA8A04" strokeWidth="1" />
          </>
        );
      case 'citrus_orange':
        return (
          <>
            <rect width="48" height="48" rx="12" fill="#FFF7ED" />
            <path d="M24 38V21" stroke="#78350F" strokeWidth="2.4" strokeLinecap="round" />
            <ellipse cx="17" cy="22" rx="6" ry="3.5" transform="rotate(-25 17 22)" fill="#059669" />
            <ellipse cx="31" cy="20" rx="6" ry="3.5" transform="rotate(25 31 20)" fill="#047857" />
            <circle cx="22" cy="14" r="5" fill="#F97316" stroke="#C2410C" strokeWidth="1" />
            <circle cx="30" cy="27" r="4.5" fill="#FB923C" stroke="#C2410C" strokeWidth="1" />
          </>
        );
      case 'olea':
        return (
          <>
            <rect width="48" height="48" rx="12" fill="#F1F5F9" />
            <path d="M24 38C23 30 25 24 24 18" stroke="#78350F" strokeWidth="2.8" strokeLinecap="round" />
            <ellipse cx="17" cy="21" rx="5.5" ry="2.2" transform="rotate(-35 17 21)" fill="#64748B" />
            <ellipse cx="31" cy="19" rx="5.5" ry="2.2" transform="rotate(35 31 19)" fill="#475569" />
            <ellipse cx="21" cy="14" rx="5" ry="2" transform="rotate(-15 21 14)" fill="#64748B" />
            <ellipse cx="29" cy="13" rx="5" ry="2" transform="rotate(15 29 13)" fill="#94A3B8" />
            <ellipse cx="26" cy="25" rx="2.5" ry="3.2" fill="#365314" />
            <ellipse cx="19" cy="27" rx="2.2" ry="3" fill="#4D7C0F" />
          </>
        );
      case 'hydrangea':
        return (
          <>
            <rect width="48" height="48" rx="12" fill="#EFF6FF" />
            <path d="M24 38V24" stroke="#059669" strokeWidth="2.2" />
            <ellipse cx="17" cy="30" rx="5.5" ry="3.5" transform="rotate(-25 17 30)" fill="#10B981" />
            <ellipse cx="31" cy="30" rx="5.5" ry="3.5" transform="rotate(25 31 30)" fill="#059669" />
            <circle cx="24" cy="17" r="9" fill="#3B82F6" />
            <circle cx="20" cy="15" r="3" fill="#93C5FD" />
            <circle cx="28" cy="15" r="3" fill="#60A5FA" />
            <circle cx="24" cy="20" r="3" fill="#BFDBFE" />
            <circle cx="24" cy="13" r="2.5" fill="#DBEAFE" />
          </>
        );
      case 'azalea':
      case 'camellia':
      case 'hibiscus':
      case 'rosa':
        return (
          <>
            <rect width="48" height="48" rx="12" fill="#FFF1F2" />
            <path d="M24 38V24" stroke="#047857" strokeWidth="2.2" />
            <ellipse cx="16" cy="29" rx="5" ry="3" transform="rotate(-25 16 29)" fill="#059669" />
            <ellipse cx="32" cy="29" rx="5" ry="3" transform="rotate(25 32 29)" fill="#047857" />
            <circle cx="24" cy="17" r="8" fill={speciesId === 'camellia' ? '#F43F5E' : speciesId === 'hibiscus' ? '#FB7185' : '#E11D48'} />
            <circle cx="24" cy="17" r="4" fill={speciesId === 'rosa' ? '#BE123C' : '#FDE047'} />
          </>
        );
      case 'agapanthus':
        return (
          <>
            <rect width="48" height="48" rx="12" fill="#EFF6FF" />
            <path d="M24 38V17" stroke="#059669" strokeWidth="2.2" />
            <path d="M18 38C15 32 14 28 16 24M30 38C33 32 34 28 32 24" stroke="#047857" strokeWidth="2" strokeLinecap="round" fill="none" />
            <circle cx="24" cy="13" r="3" fill="#2563EB" />
            <circle cx="18" cy="16" r="2.8" fill="#3B82F6" />
            <circle cx="30" cy="16" r="2.8" fill="#3B82F6" />
            <circle cx="20" cy="20" r="2.6" fill="#60A5FA" />
            <circle cx="28" cy="20" r="2.6" fill="#60A5FA" />
          </>
        );
      case 'dipladenia':
      case 'nerium_oleander':
        return (
          <>
            <rect width="48" height="48" rx="12" fill="#FDF2F8" />
            <path d="M24 38V22" stroke="#059669" strokeWidth="2" />
            <ellipse cx="16" cy="29" rx="5.5" ry="2.5" transform="rotate(-30 16 29)" fill="#047857" />
            <ellipse cx="32" cy="29" rx="5.5" ry="2.5" transform="rotate(30 32 29)" fill="#059669" />
            <path d="M24 10L27 16L33 17L28 21L29 27L24 23L19 27L20 21L15 17L21 16Z" fill="#EC4899" />
            <circle cx="24" cy="19" r="2" fill="#FDE047" />
          </>
        );
      case 'rosmarinus':
        return (
          <>
            <rect width="48" height="48" rx="12" fill="#ECFDF5" />
            <path d="M24 38V11" stroke="#78350F" strokeWidth="2" strokeLinecap="round" />
            <path d="M24 31L15 25M24 31L33 25M24 25L14 19M24 25L34 19M24 19L16 13M24 19L32 13" stroke="#047857" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="19" cy="15" r="1.8" fill="#6366F1" />
            <circle cx="29" cy="17" r="1.8" fill="#6366F1" />
          </>
        );
      case 'tomato':
      case 'pepper':
      case 'strawberry':
        return (
          <>
            <rect width="48" height="48" rx="12" fill="#FEF2F2" />
            <path d="M24 38V12" stroke="#059669" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M24 19L16 16M24 25L32 21" stroke="#059669" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="16" cy="21" r="5" fill={speciesId === 'pepper' ? '#EA580C' : '#DC2626'} />
            <circle cx="31" cy="27" r="5.5" fill={speciesId === 'pepper' ? '#16A34A' : '#EF4444'} />
            <path d="M14 17L16 15L18 17" stroke="#047857" strokeWidth="1.5" fill="none" />
            <path d="M29 22L31 20L33 22" stroke="#047857" strokeWidth="1.5" fill="none" />
          </>
        );
      case 'brassica':
        return (
          <>
            <rect width="48" height="48" rx="12" fill="#F0FDF4" />
            <circle cx="24" cy="25" r="13" fill="#047857" />
            <circle cx="24" cy="25" r="9.5" fill="#10B981" />
            <circle cx="24" cy="25" r="5.5" fill="#6EE7B7" />
            <path d="M24 15V35M14 25H34" stroke="#ECFDF5" strokeWidth="1.2" strokeOpacity="0.6" />
          </>
        );
      case 'basil':
      case 'mint':
        return (
          <>
            <rect width="48" height="48" rx="12" fill="#ECFDF5" />
            <path d="M24 38V18" stroke="#059669" strokeWidth="2.2" strokeLinecap="round" />
            <ellipse cx="17" cy="25" rx="6" ry="4.5" transform="rotate(-25 17 25)" fill="#10B981" />
            <ellipse cx="31" cy="25" rx="6" ry="4.5" transform="rotate(25 31 25)" fill="#059669" />
            <ellipse cx="24" cy="15" rx="4.5" ry="5.5" fill={speciesId === 'mint' ? '#047857' : '#34D399'} />
          </>
        );
      case 'fig_ficus_carica':
        return (
          <>
            <rect width="48" height="48" rx="12" fill="#F5F3FF" />
            <path d="M24 38V24" stroke="#78350F" strokeWidth="2.4" />
            <circle cx="17" cy="21" r="6" fill="#059669" />
            <circle cx="31" cy="21" r="6" fill="#047857" />
            <path d="M24 17C20 20 19 26 24 29C29 26 28 20 24 17Z" fill="#6D28D9" />
          </>
        );
      case 'bougainvillea':
        return (
          <>
            <rect width="48" height="48" rx="12" fill="#FDF2F8" />
            <path d="M15 36C18 27 25 22 33 14" stroke="#78350F" strokeWidth="2" strokeLinecap="round" fill="none" />
            <circle cx="20" cy="21" r="5" fill="#DB2777" />
            <circle cx="28" cy="16" r="5" fill="#EC4899" />
            <circle cx="30" cy="25" r="4.5" fill="#BE185D" />
            <circle cx="20" cy="21" r="1.5" fill="#FEF08A" />
            <circle cx="28" cy="16" r="1.5" fill="#FEF08A" />
          </>
        );
      case 'punica':
        return (
          <>
            <rect width="48" height="48" rx="12" fill="#FFF7ED" />
            <path d="M24 38V28" stroke="#78350F" strokeWidth="2.2" />
            <ellipse cx="15" cy="26" rx="5" ry="2.5" transform="rotate(-30 15 26)" fill="#059669" />
            <ellipse cx="33" cy="26" rx="5" ry="2.5" transform="rotate(30 33 26)" fill="#059669" />
            <circle cx="24" cy="22" r="8.5" fill="#DC2626" />
            <path d="M21 14L22.5 11L24 13.5L25.5 11L27 14Z" fill="#B91C1C" />
          </>
        );
      case 'jasminum':
        return (
          <>
            <rect width="48" height="48" rx="12" fill="#F0FDF4" />
            <path d="M15 35C19 26 27 23 34 15" stroke="#059669" strokeWidth="2" strokeLinecap="round" fill="none" />
            <path d="M21 15L23 19L27 19L24 22L25 26L21 23L17 26L18 22L15 19L19 19Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
            <circle cx="21" cy="20.5" r="1.5" fill="#F59E0B" />
            <circle cx="31" cy="14" r="3" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
            <circle cx="31" cy="14" r="1" fill="#F59E0B" />
          </>
        );
      case 'wisteria':
        return (
          <>
            <rect width="48" height="48" rx="12" fill="#F5F3FF" />
            <path d="M12 13H36" stroke="#78350F" strokeWidth="2.2" strokeLinecap="round" />
            <ellipse cx="18" cy="20" rx="3" ry="4" fill="#8B5CF6" />
            <ellipse cx="18" cy="27" rx="2.3" ry="3.5" fill="#A78BFA" />
            <ellipse cx="28" cy="21" rx="3.2" ry="4.5" fill="#7C3AED" />
            <ellipse cx="28" cy="29" rx="2.4" ry="3.5" fill="#8B5CF6" />
          </>
        );
      case 'ivy':
        return (
          <>
            <rect width="48" height="48" rx="12" fill="#ECFDF5" />
            <path d="M14 14C20 20 26 26 34 36" stroke="#047857" strokeWidth="2" strokeLinecap="round" fill="none" />
            <path d="M14 16L19 13L18 19L23 20L17 23L13 21Z" fill="#059669" />
            <path d="M26 24L31 21L30 27L35 28L29 31L25 29Z" fill="#047857" />
          </>
        );
    }
  };

  return (
    <svg viewBox="0 0 48 48" className={className} role="img" aria-hidden="true">
      {renderArtwork()}
    </svg>
  );
};
