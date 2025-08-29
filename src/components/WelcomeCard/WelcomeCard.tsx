// components/WelcomeCard.tsx
import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Avatar,
  Box,
  Button,
  useTheme,
} from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import PersonIcon from "@mui/icons-material/Person";

export interface WelcomeCardProps {
  title: string;
  description: string;
  userName?: string;
  avatar?: string;
  backgroundColor?: string;
  textColor?: string;
  showDecorations?: boolean;
  actionButton?: {
    text: string;
    onClick: () => void;
  };
}

const WelcomeCard: React.FC<WelcomeCardProps> = ({
  title,
  description,
  userName = "User",
  avatar,
  backgroundColor = "linear-gradient(90deg, #3b82f6, #2563eb)", // blue gradient
  textColor = "#fff",
  showDecorations = true,
  actionButton,
}) => {
  const theme = useTheme();

  return (
    <Card
      sx={{
        borderRadius: 3,
        p: 3,
        color: textColor,
        background: backgroundColor,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background decorations */}
      {showDecorations && (
        <>
          <Box
            sx={{
              position: "absolute",
              top: -30,
              right: -30,
              width: 120,
              height: 120,
              borderRadius: "50%",
              bgcolor: "rgba(255,255,255,0.15)",
            }}
          />
          <Box
            sx={{
              position: "absolute",
              bottom: -20,
              right: -20,
              width: 80,
              height: 80,
              borderRadius: "50%",
              bgcolor: "rgba(255,255,255,0.15)",
            }}
          />
          <StarIcon
            sx={{
              position: "absolute",
              top: 16,
              right: 16,
              fontSize: 20,
              color: "rgba(255,255,255,0.7)",
            }}
          />
        </>
      )}

      <CardContent sx={{ display: "flex", alignItems: "center", zIndex: 1 }}>
        {/* Avatar */}
        <Avatar
          src={avatar}
          sx={{
            width: 56,
            height: 56,
            bgcolor: avatar ? "transparent" : "rgba(255,255,255,0.25)",
            border: "2px solid rgba(255,255,255,0.25)",
            mr: 2,
          }}
        >
          {!avatar && <PersonIcon />}
        </Avatar>

        {/* Text content */}
        <Box sx={{ flexGrow: 1 }}>
          <Typography variant="h6" fontWeight="600">
            Hi, {userName}
          </Typography>
          <Typography variant="subtitle1" fontWeight="500">
            {title}
          </Typography>
          <Typography
            variant="body2"
            sx={{
              mt: 0.5,
              color: textColor === "#fff" ? theme.palette.grey[200] : "grey.700",
            }}
          >
            {description}
          </Typography>

          {/* Action Button */}
          {actionButton && (
            <Button
              variant="outlined"
              size="small"
              onClick={actionButton.onClick}
              sx={{
                mt: 2,
                color: "#fff",
                borderColor: "rgba(255,255,255,0.4)",
                backgroundColor: "rgba(255,255,255,0.15)",
                "&:hover": {
                  backgroundColor: "rgba(255,255,255,0.25)",
                },
                backdropFilter: "blur(6px)",
                borderRadius: 2,
                textTransform: "none",
              }}
            >
              {actionButton.text}
            </Button>
          )}
        </Box>

        {/* Extra Decorative Pulses */}
        {showDecorations && (
          <Box sx={{ display: "flex", gap: 1, ml: 2 }}>
            <Box
              sx={{
                width: 32,
                height: 32,
                borderRadius: "50%",
                bgcolor: "rgba(255,255,255,0.25)",
                animation: "pulse 2s infinite",
              }}
            />
            <Box
              sx={{
                width: 32,
                height: 32,
                borderRadius: "50%",
                bgcolor: "rgba(255,255,255,0.25)",
                animation: "pulse 2s infinite",
                animationDelay: "0.5s",
              }}
            />
          </Box>
        )}
      </CardContent>

      {/* Pulse Animation */}
      <style>
        {`
          @keyframes pulse {
            0% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.2); opacity: 0.6; }
            100% { transform: scale(1); opacity: 1; }
          }
        `}
      </style>
    </Card>
  );
};

export default WelcomeCard;
