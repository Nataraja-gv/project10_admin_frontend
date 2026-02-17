import React from "react";
import { Box, Typography, Grid, Card, CardContent, Button } from "@mui/material";
import CategoryIcon from "@mui/icons-material/Category";
import InventoryIcon from "@mui/icons-material/Inventory";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import AddIcon from "@mui/icons-material/Add";
import ListIcon from "@mui/icons-material/List";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import HistoryIcon from "@mui/icons-material/History";
import DashboardCustomizeIcon from "@mui/icons-material/DashboardCustomize";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const fadeInUp = {
  initial: { opacity: 0, y: 16 },
  animate: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.06, duration: 0.35 } }),
};

const getGreeting = () => {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
};

const MainDashboard = () => {
  const navigate = useNavigate();

  const statCards = [
    {
      label: "Total Categories",
      value: "0",
      icon: <CategoryIcon sx={{ fontSize: 32 }} />,
      color: "#6366f1",
      gradient: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
      bgColor: "rgba(99, 102, 241, 0.12)",
      trend: "+0%",
    },
    {
      label: "Total Products",
      value: "0",
      icon: <InventoryIcon sx={{ fontSize: 32 }} />,
      color: "#8b5cf6",
      gradient: "linear-gradient(135deg, #8b5cf6 0%, #a78bfa 100%)",
      bgColor: "rgba(139, 92, 246, 0.12)",
      trend: "+0%",
    },
    {
      label: "Total Orders",
      value: "0",
      icon: <ShoppingCartIcon sx={{ fontSize: 32 }} />,
      color: "#ec4899",
      gradient: "linear-gradient(135deg, #ec4899 0%, #f472b6 100%)",
      bgColor: "rgba(236, 72, 153, 0.12)",
      trend: "+0%",
    },
  ];

  const quickActions = [
    { label: "View Categories", path: "/category", icon: <ListIcon />, color: "#6366f1" },
    { label: "Add Category", path: "/category/add", icon: <AddIcon />, color: "#8b5cf6" },
    { label: "View Products", path: "/products", icon: <ListIcon />, color: "#ec4899" },
    { label: "Add Product", path: "/product/add", icon: <AddIcon />, color: "#f59e0b" },
    { label: "View Orders", path: "/orders", icon: <ShoppingCartIcon />, color: "#10b981" },
  ];

  const recentActivity = [
    { action: "No recent activity", time: "Get started by adding your first category or product" },
  ];

  return (
    <Box
      sx={{
        p: { xs: 2, sm: 3 },
        minHeight: "100vh",
        background: "linear-gradient(160deg, #f1f5f9 0%, #e2e8f0 50%, #f8fafc 100%)",
        backgroundAttachment: "fixed",
        maxWidth: 1400,
        mx: "auto",
      }}
    >
      {/* Welcome banner */}
      <Box
        component={motion.div}
        variants={fadeInUp}
        initial="initial"
        animate="animate"
        custom={0}
        sx={{
          mb: 4,
          p: 3,
          borderRadius: 3,
          position: "relative",
          overflow: "hidden",
          background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a78bfa 100%)",
          boxShadow: "0 20px 50px -12px rgba(99, 102, 241, 0.4)",
          border: "1px solid rgba(255,255,255,0.15)",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: -60,
            right: -60,
            width: 200,
            height: 200,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.08)",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            bottom: -40,
            right: 80,
            width: 120,
            height: 120,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.06)",
          }}
        />
        <Box sx={{ position: "relative", display: "flex", alignItems: "center", gap: 2, flexWrap: "wrap" }}>
          <Box
            sx={{
              width: 56,
              height: 56,
              borderRadius: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "rgba(255,255,255,0.2)",
              color: "#fff",
            }}
          >
            <DashboardCustomizeIcon sx={{ fontSize: 32 }} />
          </Box>
          <Box>
            <Typography variant="h4" fontWeight={800} sx={{ color: "#fff", letterSpacing: "-0.02em", mb: 0.5 }}>
              {getGreeting()}
            </Typography>
            <Typography variant="body1" sx={{ color: "rgba(255,255,255,0.9)", fontWeight: 500 }}>
              Here's what's happening with your store today.
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Stats overview */}
      <Typography
        component={motion.span}
        variants={fadeInUp}
        initial="initial"
        animate="animate"
        custom={1}
        variant="subtitle2"
        sx={{
          display: "block",
          color: "#64748b",
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "0.08em",
          mb: 2,
        }}
      >
        Overview
      </Typography>
      <Grid container spacing={3} mb={4}>
        {statCards.map((card, i) => (
          <Grid item xs={12} sm={6} md={4} key={card.label}>
            <Card
              component={motion.div}
              variants={fadeInUp}
              initial="initial"
              animate="animate"
              custom={i + 1}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              elevation={0}
              sx={{
                borderRadius: 3,
                border: "1px solid rgba(148, 163, 184, 0.25)",
                background: "rgba(255, 255, 255, 0.9)",
                backdropFilter: "blur(12px)",
                overflow: "hidden",
                transition: "box-shadow 0.3s ease",
                "&:hover": {
                  boxShadow: `0 24px 48px -12px ${card.color}40, 0 0 0 1px ${card.color}15`,
                },
              }}
            >
              <Box
                sx={{
                  height: 4,
                  background: card.gradient,
                }}
              />
              <CardContent sx={{ p: 3 }}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "flex-start",
                    justifyContent: "space-between",
                    mb: 2,
                  }}
                >
                  <Box
                    sx={{
                      width: 52,
                      height: 52,
                      borderRadius: 2,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: card.gradient,
                      color: "#fff",
                      boxShadow: `0 8px 20px -4px ${card.color}50`,
                    }}
                  >
                    {card.icon}
                  </Box>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 0.5,
                      px: 1.5,
                      py: 0.5,
                      borderRadius: 2,
                      backgroundColor: "rgba(16, 185, 129, 0.12)",
                      color: "#059669",
                    }}
                  >
                    <TrendingUpIcon sx={{ fontSize: 14 }} />
                    <Typography variant="caption" fontWeight={700}>
                      {card.trend}
                    </Typography>
                  </Box>
                </Box>
                <Typography variant="h3" fontWeight={800} mb={0.5} sx={{ color: "#0f172a", letterSpacing: "-0.02em" }}>
                  {card.value}
                </Typography>
                <Typography variant="body2" sx={{ color: "#64748b", fontWeight: 600 }}>
                  {card.label}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        {/* Quick actions section */}
        <Grid item xs={12} md={8}>
          <Card
            component={motion.div}
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            custom={4}
            elevation={0}
            sx={{
              borderRadius: 3,
              border: "1px solid rgba(148, 163, 184, 0.25)",
              background: "rgba(255, 255, 255, 0.85)",
              backdropFilter: "blur(12px)",
              height: "100%",
            }}
          >
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 3 }}>
                <Box
                  sx={{
                    width: 36,
                    height: 36,
                    borderRadius: 1.5,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                    color: "#fff",
                  }}
                >
                  <RocketLaunchIcon sx={{ fontSize: 20 }} />
                </Box>
                <Typography variant="h6" fontWeight={700} sx={{ color: "#0f172a", letterSpacing: "-0.01em" }}>
                  Quick Actions
                </Typography>
              </Box>
              <Grid container spacing={2}>
                {quickActions.map((action, i) => (
                  <Grid item xs={12} sm={6} key={action.path + action.label}>
                    <Button
                      component={motion.button}
                      variants={fadeInUp}
                      initial="initial"
                      animate="animate"
                      custom={4 + i * 0.5}
                      whileHover={{ x: 4, transition: { duration: 0.15 } }}
                      whileTap={{ scale: 0.98 }}
                      fullWidth
                      disableRipple
                      onClick={() => navigate(action.path)}
                      startIcon={
                        <Box
                          sx={{
                            width: 40,
                            height: 40,
                            borderRadius: 2,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            backgroundColor: `${action.color}18`,
                            color: action.color,
                            transition: "transform 0.2s ease",
                            ".MuiButton-root:hover &": { transform: "scale(1.05)" },
                          }}
                        >
                          {action.icon}
                        </Box>
                      }
                      endIcon={<ArrowForwardIcon sx={{ fontSize: 18, color: action.color }} />}
                      sx={{
                        py: 2,
                        px: 2,
                        justifyContent: "space-between",
                        borderRadius: 2,
                        border: "1px solid rgba(148, 163, 184, 0.2)",
                        backgroundColor: "rgba(255, 255, 255, 0.7)",
                        color: "#334155",
                        fontWeight: 600,
                        textTransform: "none",
                        transition: "background-color 0.2s, border-color 0.2s, box-shadow 0.2s",
                        "&:hover": {
                          backgroundColor: `${action.color}14`,
                          borderColor: `${action.color}50`,
                          color: "#0f172a",
                          boxShadow: `0 8px 20px -4px ${action.color}25`,
                        },
                        "& .MuiButton-startIcon": { mr: 1.5 },
                      }}
                    >
                      {action.label}
                    </Button>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Recent activity section */}
        <Grid item xs={12} md={4}>
          <Card
            component={motion.div}
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            custom={5}
            elevation={0}
            sx={{
              borderRadius: 3,
              border: "1px solid rgba(148, 163, 184, 0.25)",
              background: "rgba(255, 255, 255, 0.85)",
              backdropFilter: "blur(12px)",
              height: "100%",
            }}
          >
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 3 }}>
                <Box
                  sx={{
                    width: 36,
                    height: 36,
                    borderRadius: 1.5,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "rgba(100, 116, 139, 0.12)",
                    color: "#64748b",
                  }}
                >
                  <HistoryIcon sx={{ fontSize: 20 }} />
                </Box>
                <Typography variant="h6" fontWeight={700} sx={{ color: "#0f172a", letterSpacing: "-0.01em" }}>
                  Recent Activity
                </Typography>
              </Box>
              <Box
                sx={{
                  position: "relative",
                  pl: 2.5,
                  borderLeft: "2px solid",
                  borderColor: "rgba(148, 163, 184, 0.3)",
                }}
              >
                {recentActivity.map((activity, index) => (
                  <Box
                    key={index}
                    sx={{
                      position: "relative",
                      pb: 2,
                      "&::before": {
                        content: '""',
                        position: "absolute",
                        left: "-5px",
                        top: 6,
                        width: 10,
                        height: 10,
                        borderRadius: "50%",
                        backgroundColor: "#94a3b8",
                        border: "2px solid #f8fafc",
                      },
                    }}
                  >
                    <Typography variant="body2" fontWeight={600} mb={0.5} sx={{ color: "#334155" }}>
                      {activity.action}
                    </Typography>
                    <Typography variant="caption" sx={{ color: "#94a3b8", lineHeight: 1.4 }}>
                      {activity.time}
                    </Typography>
                  </Box>
                ))}
              </Box>
              <Box sx={{ mt: 3, pt: 2, borderTop: "1px solid rgba(148, 163, 184, 0.2)" }}>
                <Typography variant="caption" sx={{ color: "#64748b", display: "block", mb: 1.5 }}>
                  Get started in seconds
                </Typography>
                <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                  <Button
                    component={motion.button}
                    whileHover={{ x: 2 }}
                    whileTap={{ scale: 0.98 }}
                    size="small"
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={() => navigate("/category/add")}
                    sx={{
                      justifyContent: "flex-start",
                      textTransform: "none",
                      fontWeight: 600,
                      borderRadius: 2,
                      py: 1.25,
                      background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                      boxShadow: "0 4px 14px -2px rgba(99, 102, 241, 0.4)",
                      "&:hover": {
                        background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
                        boxShadow: "0 6px 20px -2px rgba(99, 102, 241, 0.5)",
                      },
                    }}
                  >
                    Add category
                  </Button>
                  <Button
                    component={motion.button}
                    whileHover={{ x: 2 }}
                    whileTap={{ scale: 0.98 }}
                    size="small"
                    variant="outlined"
                    startIcon={<AddIcon />}
                    onClick={() => navigate("/product/add")}
                    sx={{
                      justifyContent: "flex-start",
                      textTransform: "none",
                      fontWeight: 600,
                      borderRadius: 2,
                      py: 1.25,
                      borderColor: "rgba(148, 163, 184, 0.4)",
                      color: "#475569",
                      "&:hover": {
                        borderColor: "#6366f1",
                        backgroundColor: "rgba(99, 102, 241, 0.08)",
                        color: "#6366f1",
                      },
                    }}
                  >
                    Add product
                  </Button>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default MainDashboard;