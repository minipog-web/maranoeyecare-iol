'use client';

import React from 'react';
import {
  AcademicCapIcon,
  AdjustmentsHorizontalIcon,
  ArrowDownIcon,
  ArrowLeftIcon,
  ArrowPathIcon,
  ArrowRightIcon,
  BanknotesIcon,
  Bars3Icon,
  BeakerIcon,
  BoltIcon,
  BookOpenIcon,
  BuildingOfficeIcon,
  CalendarDaysIcon,
  ChatBubbleBottomCenterTextIcon,
  ChatBubbleLeftRightIcon,
  CheckBadgeIcon,
  CheckCircleIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronUpIcon,
  ClipboardDocumentCheckIcon,
  ClipboardDocumentListIcon,
  ClockIcon,
  ComputerDesktopIcon,
  CpuChipIcon,
  CreditCardIcon,
  CursorArrowRaysIcon,
  DevicePhoneMobileIcon,
  DocumentCheckIcon,
  DocumentTextIcon,
  ExclamationCircleIcon,
  ExclamationTriangleIcon,
  EyeDropperIcon,
  EyeIcon,
  EyeSlashIcon,
  HandRaisedIcon,
  HeartIcon,
  HomeIcon,
  InformationCircleIcon,
  LockClosedIcon,
  MagnifyingGlassIcon,
  MapPinIcon,
  MoonIcon,
  PauseIcon,
  PhoneIcon,
  PlayIcon,
  PlusCircleIcon,
  QuestionMarkCircleIcon,
  ScaleIcon,
  ShieldCheckIcon,
  ShieldExclamationIcon,
  SparklesIcon,
  StarIcon,
  SunIcon,
  TagIcon,
  TrophyIcon,
  UserCircleIcon,
  UserGroupIcon,
  UserIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';
import {
  AcademicCapIcon as AcademicCapSolid,
  CheckBadgeIcon as CheckBadgeSolid,
  CheckCircleIcon as CheckCircleSolid,
  ExclamationTriangleIcon as ExclamationTriangleSolid,
  InformationCircleIcon as InformationCircleSolid,
  MoonIcon as MoonSolid,
  PhoneIcon as PhoneSolid,
  PlayIcon as PlaySolid,
  ShieldCheckIcon as ShieldCheckSolid,
  SparklesIcon as SparklesSolid,
  StarIcon as StarSolid,
  SunIcon as SunSolid,
  UserIcon as UserSolid,
} from '@heroicons/react/24/solid';

type IconComponentType = React.ComponentType<React.SVGProps<SVGSVGElement>>;

const OUTLINE_ICONS: Record<string, IconComponentType> = {
  AcademicCapIcon,
  AdjustmentsHorizontalIcon,
  ArrowDownIcon,
  ArrowLeftIcon,
  ArrowPathIcon,
  ArrowRightIcon,
  BanknotesIcon,
  Bars3Icon,
  BeakerIcon,
  BoltIcon,
  BookOpenIcon,
  BuildingOfficeIcon,
  CalendarDaysIcon,
  ChatBubbleBottomCenterTextIcon,
  ChatBubbleLeftRightIcon,
  CheckBadgeIcon,
  CheckCircleIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronUpIcon,
  ClipboardDocumentCheckIcon,
  ClipboardDocumentListIcon,
  ClockIcon,
  ComputerDesktopIcon,
  CpuChipIcon,
  CreditCardIcon,
  CursorArrowRaysIcon,
  DevicePhoneMobileIcon,
  DocumentCheckIcon,
  DocumentTextIcon,
  ExclamationCircleIcon,
  ExclamationTriangleIcon,
  EyeDropperIcon,
  EyeIcon,
  EyeSlashIcon,
  HandRaisedIcon,
  HeartIcon,
  HomeIcon,
  InformationCircleIcon,
  LockClosedIcon,
  MagnifyingGlassIcon,
  MapPinIcon,
  MoonIcon,
  PauseIcon,
  PhoneIcon,
  PlayIcon,
  PlusCircleIcon,
  QuestionMarkCircleIcon,
  ScaleIcon,
  ShieldCheckIcon,
  ShieldExclamationIcon,
  SparklesIcon,
  StarIcon,
  SunIcon,
  TagIcon,
  TrophyIcon,
  UserCircleIcon,
  UserGroupIcon,
  UserIcon,
  XMarkIcon,
};

const SOLID_ICONS: Record<string, IconComponentType> = {
  AcademicCapIcon: AcademicCapSolid,
  CheckBadgeIcon: CheckBadgeSolid,
  CheckCircleIcon: CheckCircleSolid,
  ExclamationTriangleIcon: ExclamationTriangleSolid,
  InformationCircleIcon: InformationCircleSolid,
  MoonIcon: MoonSolid,
  PhoneIcon: PhoneSolid,
  PlayIcon: PlaySolid,
  ShieldCheckIcon: ShieldCheckSolid,
  SparklesIcon: SparklesSolid,
  StarIcon: StarSolid,
  SunIcon: SunSolid,
  UserIcon: UserSolid,
};

type IconVariant = 'outline' | 'solid';

interface IconProps extends React.SVGProps<SVGSVGElement> {
  name: string;
  variant?: IconVariant;
  size?: number;
  className?: string;
}

function Icon({ name, variant = 'outline', size = 24, className = '', ...props }: IconProps) {
  const isDecorative = !props['aria-label'] && !props['aria-labelledby'];
  const a11yProps = {
    'aria-hidden': isDecorative ? true : props['aria-hidden'],
    focusable: false as const,
  };

  if (name === 'Brain' || name === 'BrainIcon') {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        {...a11yProps}
        {...props}
      >
        <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
        <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
        <path d="M12 5V18" />
        <path d="M12 15h1.5a2.5 2.5 0 0 0 0-5H12" />
        <path d="M12 12h-1.5a2.5 2.5 0 0 0 0 5H12" />
      </svg>
    );
  }

  const IconComponent =
    (variant === 'solid' ? SOLID_ICONS[name] : undefined) || OUTLINE_ICONS[name];

  if (!IconComponent) {
    return (
      <QuestionMarkCircleIcon
        width={size}
        height={size}
        className={`text-gray-400 ${className}`}
        {...a11yProps}
        {...props}
      />
    );
  }

  return (
    <IconComponent width={size} height={size} className={className} {...a11yProps} {...props} />
  );
}

export default Icon;
