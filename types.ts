import type { Dispatch, SetStateAction } from 'react';

export enum ComponentType {
  Header = 'Header',
  Text = 'Text',
  Image = 'Image',
  Video = 'Video',
  Button = 'Button',
  Feed = 'Feed',
  ContentCarousel = 'ContentCarousel',
  CardGrid = 'CardGrid',
  Lesson = 'Lesson',
  ProfilePage = 'ProfilePage',
  SubPageGrid = 'SubPageGrid',
  RichFeed = 'RichFeed',
  CommunityFeed = 'CommunityFeed',
}

export enum AuthMethod {
  None = 'none',
  EmailOnly = 'email-only',
  EmailPassword = 'email-password',
}

export interface AuthSettings {
  method: AuthMethod;
}

export interface Branding {
  primaryColor: string;
  secondaryColor: string;
  backgroundColor: string;
  textColor: string;
  fontFamily: string;
  logoUrl: string;
  appName: string;
}

export interface CarouselItem {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  link: string;
  isLocked?: boolean;
  productId?: string;
}

export interface GridItem {
  id:string;
  title: string;
  thumbnailUrl: string;
  link: string;
  isLocked?: boolean;
  productId?: string;
}

export interface RichFeedSection {
  id: string;
  icon: string;
  title: string;
  content: string;
}

export interface RichFeedItem {
  id: string;
  author: string;
  avatarUrl: string;
  date: string;
  title: string;
  sections: RichFeedSection[];
}

export interface CommunityPost {
  id: string;
  author: string;
  avatarUrl: string;
  date: string;
  content: string;
  imageUrl?: string;
  likes: number;
  comments: number;
}

export interface Notification {
    id: string;
    user: string;
    avatarUrl: string;
    message: string;
    time: string;
    read: boolean;
}


export interface AppComponent {
  id: string;
  type: ComponentType;
  props: Record<string, any>;
}

export interface Page {
  id: string;
  name: string;
  path: string;
  components: AppComponent[];
  parentId?: string;
  thumbnailUrl?: string;
  description?: string;
  isCore?: boolean;
}

export interface AppData {
  id: string;
  branding: Branding;
  pages: Page[];
  auth: AuthSettings;
  navTabOrder: string[];
}

export type Action =
  | { type: 'SET_APP_DATA'; payload: AppData }
  | { type: 'UPDATE_BRANDING'; payload: Partial<Branding> }
  | { type: 'UPDATE_AUTH'; payload: Partial<AuthSettings> }
  | { type: 'ADD_PAGE'; payload: Page }
  | { type: 'REMOVE_PAGE'; payload: { pageId: string } }
  | { type: 'SELECT_PAGE'; payload: { pageId: string } }
  | { type: 'UPDATE_PAGE'; payload: { pageId: string, props: Partial<Omit<Page, 'id' | 'components'>> } }
  | { type: 'UPDATE_NAV_TAB_ORDER'; payload: string[] }
  | { type: 'ADD_COMPONENT'; payload: { pageId: string; component: AppComponent } }
  | { type: 'UPDATE_COMPONENT'; payload: { pageId: string; componentId: string; props: Record<string, any> } }
  | { type: 'REMOVE_COMPONENT'; payload: { pageId: string; componentId: string } }
  | { type: 'REORDER_COMPONENT'; payload: { pageId: string; componentId: string; direction: 'up' | 'down' } };

export interface AppBuilderContextType {
  appData: AppData;
  activePageId: string | null;
  selectedComponentId: string | null;
  dispatch: Dispatch<Action>;
  setSelectedComponentId: (id: string | null) => void;
  isPreview: boolean;
  // FIX: Use the correct type for a React state setter function.
  setIsPreview: Dispatch<SetStateAction<boolean>>;
}

declare module './components/preview/CardGridComponent' {
    interface CardGridProps {
        onNavigate?: (pageId: string) => void;
    }
}