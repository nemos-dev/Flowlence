"use client";

import { useState } from "react";
import Link from "next/link";
import { adminStats, recentTransactions, chartData, freelancers } from "@/lib/data";
import {
  Users,
  Briefcase,
  DollarSign,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  MoreVertical,
  Search,
  Bell,
  Settings,
  Home,
  BarChart3,
  UserCheck,
  CreditCard,
  FileText,
  LogOut,
  Sparkles,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

const sidebarItems = [
  { icon: Home, label: "Dashboard", href: "/admin", active: true },
  { icon: Users, label: "Users", href: "#" },
  { icon: UserCheck, label: "Freelancers", href: "#" },
  { icon: Briefcase, label: "Projects", href: "#" },
  { icon: CreditCard, label: "Transactions", href: "#" },
  { icon: BarChart3, label: "Analytics", href: "#" },
  { icon: FileText, label: "Reports", href: "#" },
  { icon: Settings, label: "Settings", href: "#" },
];

const statCards = [
  {
    title: "Total Users",
    value: adminStats.totalUsers.toLocaleString(),
    change: adminStats.userGrowth,
    icon: Users,
    color: "from-cyan-500 to-teal-500",
  },
  {
    title: "Active Freelancers",
    value: adminStats.activeFreelancers.toLocaleString(),
    change: adminStats.freelancerGrowth,
    icon: UserCheck,
    color: "from-teal-500 to-emerald-500",
  },
  {
    title: "Total Projects",
    value: adminStats.totalProjects.toLocaleString(),
    change: adminStats.projectGrowth,
    icon: Briefcase,
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Total Revenue",
    value: `$${(adminStats.revenue / 1000000).toFixed(2)}M`,
    change: adminStats.revenueGrowth,
    icon: DollarSign,
    color: "from-emerald-500 to-teal-500",
  },
];

export default function AdminPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 h-full bg-card border-r border-border z-40 transition-all duration-300",
          sidebarOpen ? "w-64" : "w-20"
        )}
      >
        {/* Logo */}
        <div className="h-16 flex items-center gap-3 px-4 border-b border-border">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-6 h-6 text-primary-foreground" />
          </div>
          {sidebarOpen && (
            <span className="text-lg font-bold text-card-foreground">FlowLance</span>
          )}
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-1">
          {sidebarItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors",
                item.active
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              )}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {sidebarOpen && <span className="font-medium">{item.label}</span>}
            </Link>
          ))}
        </nav>

        {/* Bottom */}
        <div className="absolute bottom-4 left-4 right-4">
          <Link
            href="/"
            className="flex items-center gap-3 px-3 py-2.5 text-muted-foreground hover:bg-secondary hover:text-foreground rounded-xl transition-colors"
          >
            <LogOut className="w-5 h-5 flex-shrink-0" />
            {sidebarOpen && <span className="font-medium">Back to Site</span>}
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main
        className={cn(
          "flex-1 transition-all duration-300",
          sidebarOpen ? "ml-64" : "ml-20"
        )}
      >
        {/* Header */}
        <header className="h-16 bg-card border-b border-border flex items-center justify-between px-6 sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-secondary rounded-lg transition-colors"
            >
              <ChevronDown
                className={cn(
                  "w-5 h-5 text-muted-foreground transition-transform",
                  sidebarOpen ? "rotate-90" : "-rotate-90"
                )}
              />
            </button>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search..."
                className="w-64 h-10 pl-10 pr-4 bg-secondary border border-border rounded-xl text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="p-2 hover:bg-secondary rounded-lg transition-colors relative">
              <Bell className="w-5 h-5 text-muted-foreground" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
            </button>
            <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
              <Settings className="w-5 h-5 text-muted-foreground" />
            </button>
            <div className="flex items-center gap-2 pl-3 border-l border-border">
              <img
                src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=40&h=40&fit=crop&crop=face"
                alt="Admin"
                className="w-8 h-8 rounded-full object-cover"
              />
              <span className="text-sm font-medium text-card-foreground">Admin</span>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-6">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
            <p className="text-muted-foreground">Welcome back! Here&apos;s what&apos;s happening.</p>
          </div>

          {/* Stats Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {statCards.map((stat) => (
              <div
                key={stat.title}
                className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg hover:shadow-primary/5 transition-shadow"
              >
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={cn(
                      "w-12 h-12 rounded-xl bg-gradient-to-br flex items-center justify-center",
                      stat.color
                    )}
                  >
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                  <div
                    className={cn(
                      "flex items-center gap-1 text-sm font-medium",
                      stat.change > 0 ? "text-green-500" : "text-red-500"
                    )}
                  >
                    {stat.change > 0 ? (
                      <ArrowUpRight className="w-4 h-4" />
                    ) : (
                      <ArrowDownRight className="w-4 h-4" />
                    )}
                    {Math.abs(stat.change)}%
                  </div>
                </div>
                <p className="text-2xl font-bold text-card-foreground">{stat.value}</p>
                <p className="text-muted-foreground text-sm">{stat.title}</p>
              </div>
            ))}
          </div>

          {/* Charts */}
          <div className="grid lg:grid-cols-2 gap-6 mb-8">
            {/* Revenue Chart */}
            <div className="bg-card border border-border rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-card-foreground">Revenue Overview</h2>
                <Button variant="ghost" size="icon">
                  <MoreVertical className="w-5 h-5" />
                </Button>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="oklch(0.75 0.15 195)" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="oklch(0.75 0.15 195)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.22 0 0)" />
                    <XAxis dataKey="month" stroke="oklch(0.6 0 0)" fontSize={12} />
                    <YAxis stroke="oklch(0.6 0 0)" fontSize={12} tickFormatter={(value) => `$${value / 1000}k`} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "oklch(0.12 0 0)",
                        border: "1px solid oklch(0.22 0 0)",
                        borderRadius: "12px",
                      }}
                      labelStyle={{ color: "oklch(0.95 0 0)" }}
                      formatter={(value: number) => [`$${value.toLocaleString()}`, "Revenue"]}
                    />
                    <Area
                      type="monotone"
                      dataKey="revenue"
                      stroke="oklch(0.75 0.15 195)"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#colorRevenue)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Users Chart */}
            <div className="bg-card border border-border rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-card-foreground">User Growth</h2>
                <Button variant="ghost" size="icon">
                  <MoreVertical className="w-5 h-5" />
                </Button>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.22 0 0)" />
                    <XAxis dataKey="month" stroke="oklch(0.6 0 0)" fontSize={12} />
                    <YAxis stroke="oklch(0.6 0 0)" fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "oklch(0.12 0 0)",
                        border: "1px solid oklch(0.22 0 0)",
                        borderRadius: "12px",
                      }}
                      labelStyle={{ color: "oklch(0.95 0 0)" }}
                      formatter={(value: number) => [value.toLocaleString(), "Users"]}
                    />
                    <Bar dataKey="users" fill="oklch(0.65 0.12 180)" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Tables */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Recent Transactions */}
            <div className="bg-card border border-border rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-card-foreground">
                  Recent Transactions
                </h2>
                <Button variant="outline" size="sm">
                  View All
                </Button>
              </div>
              <div className="space-y-4">
                {recentTransactions.map((transaction) => (
                  <div
                    key={transaction.id}
                    className="flex items-center justify-between p-3 bg-secondary/30 rounded-xl"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={cn(
                          "w-10 h-10 rounded-lg flex items-center justify-center",
                          transaction.type === "Payment"
                            ? "bg-green-500/20"
                            : transaction.type === "Withdrawal"
                            ? "bg-blue-500/20"
                            : "bg-orange-500/20"
                        )}
                      >
                        <DollarSign
                          className={cn(
                            "w-5 h-5",
                            transaction.type === "Payment"
                              ? "text-green-500"
                              : transaction.type === "Withdrawal"
                              ? "text-blue-500"
                              : "text-orange-500"
                          )}
                        />
                      </div>
                      <div>
                        <p className="font-medium text-card-foreground">{transaction.user}</p>
                        <p className="text-sm text-muted-foreground">{transaction.type}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-card-foreground">
                        ${transaction.amount.toLocaleString()}
                      </p>
                      <span
                        className={cn(
                          "text-xs px-2 py-0.5 rounded-full",
                          transaction.status === "completed"
                            ? "bg-green-500/20 text-green-500"
                            : transaction.status === "pending"
                            ? "bg-yellow-500/20 text-yellow-500"
                            : "bg-blue-500/20 text-blue-500"
                        )}
                      >
                        {transaction.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Freelancers */}
            <div className="bg-card border border-border rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-card-foreground">Top Freelancers</h2>
                <Button variant="outline" size="sm">
                  View All
                </Button>
              </div>
              <div className="space-y-4">
                {freelancers.slice(0, 5).map((freelancer, index) => (
                  <div
                    key={freelancer.id}
                    className="flex items-center justify-between p-3 bg-secondary/30 rounded-xl"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-6 text-center font-bold text-muted-foreground">
                        #{index + 1}
                      </span>
                      <img
                        src={freelancer.avatar}
                        alt={freelancer.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div>
                        <p className="font-medium text-card-foreground">{freelancer.name}</p>
                        <p className="text-sm text-muted-foreground">{freelancer.role}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-yellow-500">
                      <TrendingUp className="w-4 h-4" />
                      <span className="font-medium">{freelancer.rating}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
