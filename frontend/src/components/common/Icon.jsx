import { useEffect, useState } from 'react'
import {
  Award, BadgeCheck, Banknote, Bike, Book, BookMarked, BookOpen, Briefcase, BriefcaseBusiness,
  Building, Building2, Calendar, CalendarClock, CalendarDays, Camera, Car, ChartColumn, ChartLine,
  ChartNoAxesColumn, ChartSpline, Check, CheckCheck, CheckCircle2, ChevronDown, ChevronLeft,
  ChevronRight, ChevronUp, ChevronsUpDown, Circle, Clipboard, ClipboardList, Clock, Cloud, Cog, Coins,
  Compass, Copy, Cpu, CreditCard, Crown, Database, DollarSign, Download, Droplet, Eye, EyeOff,
  File, FileText, Filter, Flag, Flame, Folder, Gavel, Gem, Gift, Globe, GraduationCap, GripVertical,
  Gauge, HandCoins, HandHelping, Handshake, HardDrive, Headphones, Heart, HelpCircle, History,
  Home, Hourglass, Image, Info, Key, Languages, Landmark, Laptop, LayoutDashboard, LayoutGrid,
  LayoutList, Leaf, Library, Link, Link2, List, ListChecks, Lock, Mail, Map, MapPin, MapPinned,
  Megaphone, MessageCircle, MessageSquare, Mic, Minus, Monitor, Moon, MousePointer, MoveRight,
  Music, Navigation, Network, Newspaper, Package, Palette, Paperclip, Pause, PenLine, Pencil,
  Percent, Phone, PhoneCall, PieChart, PiggyBank, Plane, Play, Plus, Podcast, Printer, Puzzle,
  QrCode, Radio, Receipt, Recycle, RefreshCw, Rocket, RotateCw, Rss, Scale, School,
  Search, Send, Server, Settings, Share2, Shield, ShieldCheck, ShoppingBag, ShoppingCart, Signpost,
  SlidersHorizontal, Smartphone, SortAsc, SortDesc, Sparkles, Sprout, SquareArrowOutUpRight, Star,
  StopCircle, Store, Subtitles, Sun, Tablet, Tag, Target, ThumbsUp, Timer, TrendingDown,
  TrendingUp, TriangleAlert, Truck, Trophy, Tv, Unlock, Upload, User, UserRound, Users, Video,
  Volume2, Wallet, Warehouse, Wifi, Wind, Wrench, X, XCircle, Zap, ZoomIn,
} from 'lucide-react'

// Registry ikon populer di-import named agar tree-shaking bekerja — `import * as`
// menarik seluruh katalog Lucide (~2.600 ikon, +740 kB) ke bundle utama.
// Nama di luar registry di-load on-demand lewat dynamic import, sehingga seluruh
// katalog tetap tersedia tanpa membebani first-load.
const REG = {
  Award, BadgeCheck, Banknote, Bike, Book, BookMarked, BookOpen, Briefcase, BriefcaseBusiness,
  Building, Building2, Calendar, CalendarClock, CalendarDays, Camera, Car, ChartColumn, ChartLine,
  ChartNoAxesColumn, ChartSpline, Check, CheckCheck, CheckCircle2, ChevronDown, ChevronLeft,
  ChevronRight, ChevronUp, ChevronsUpDown, Circle, Clipboard, ClipboardList, Clock, Cloud, Cog, Coins,
  Compass, Copy, Cpu, CreditCard, Crown, Database, DollarSign, Download, Droplet, Eye, EyeOff,
  File, FileText, Filter, Flag, Flame, Folder, Gavel, Gem, Gift, Globe, GraduationCap, GripVertical,
  Gauge, HandCoins, HandHelping, Handshake, HardDrive, Headphones, Heart, HelpCircle, History,
  Home, Hourglass, Image, Info, Key, Languages, Landmark, Laptop, LayoutDashboard, LayoutGrid,
  LayoutList, Leaf, Library, Link, Link2, List, ListChecks, Lock, Mail, Map, MapPin, MapPinned,
  Megaphone, MessageCircle, MessageSquare, Mic, Minus, Monitor, Moon, MousePointer, MoveRight,
  Music, Navigation, Network, Newspaper, Package, Palette, Paperclip, Pause, PenLine, Pencil,
  Percent, Phone, PhoneCall, PieChart, PiggyBank, Plane, Play, Plus, Podcast, Printer, Puzzle,
  QrCode, Radio, Receipt, Recycle, RefreshCw, Rocket, RotateCw, Rss, Scale, School,
  Search, Send, Server, Settings, Share2, Shield, ShieldCheck, ShoppingBag, ShoppingCart, Signpost,
  SlidersHorizontal, Smartphone, SortAsc, SortDesc, Sparkles, Sprout, SquareArrowOutUpRight, Star,
  StopCircle, Store, Subtitles, Sun, Tablet, Tag, Target, ThumbsUp, Timer, TrendingDown,
  TrendingUp, TriangleAlert, Truck, Trophy, Tv, Unlock, Upload, User, UserRound, Users, Video,
  Volume2, Wallet, Warehouse, Wifi, Wind, Wrench, X, XCircle, Zap, ZoomIn,
}

let fullCatalog = null

export default function Icon({ name, size = 24, strokeWidth = 1.25, className = '' }) {
  const known = REG[name]
  const [fallback, setFallback] = useState(null)
  useEffect(() => {
    if (known || !name) {
      setFallback(null)
      return undefined
    }
    let alive = true
    const load = fullCatalog ? Promise.resolve(fullCatalog) : import('lucide-react')
    load.then((m) => {
      fullCatalog = m
      if (alive) setFallback(m[name] ?? m.Circle)
    })
    return () => {
      alive = false
    }
  }, [name, known])
  const Cmp = known ?? fallback ?? Circle
  return <Cmp size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" />
}
