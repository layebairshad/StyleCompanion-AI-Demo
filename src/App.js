import React, { useState, useEffect, useRef } from 'react';
import { Smartphone, MessageSquare, Store, Activity, Users, TrendingUp, ShoppingBag, Clock, CheckCircle, XCircle } from 'lucide-react';

const StyleCompanionDemo = () => {
  const [activeView, setActiveView] = useState("customer");
  const [activeChannel, setActiveChannel] = useState("mobile");
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState("");
  const [agentActivity, setAgentActivity] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const [conversationStage, setConversationStage] = useState(0);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (messages.length === 0) {
      setTimeout(() => {
        addMessage(
          "agent",
          "Hi Riya! 👋 I noticed you've been browsing ethnic wear. Have any occasions coming up?",
          []
        );
      }, 800);
    }
  }, []);

  const conversationFlows = {
    mobile: [
      {
        userMsg: "Yes! My friend's wedding next weekend",
        agentResponse: "Perfect! What's the vibe? Traditional or fusion?",
        agentActions: [
          {
            agent: "Master Agent",
            action: "Detected event: Wedding",
            status: "success",
          },
          {
            agent: "Master Agent",
            action: "Timeline identified: 7 days",
            status: "success",
          },
        ],
      },
      {
        userMsg: "Something traditional but not too heavy",
        agentResponse:
          "Based on your style, here are 3 looks I curated for you! ✨",
        products: [
          {
            name: "Blue Anarkali Set",
            price: 4299,
            location: "Phoenix Mall",
            img: "👗",
          },
          {
            name: "Emerald Kurta Set",
            price: 3850,
            location: "Available Online",
            img: "👘",
          },
          {
            name: "Peach Lehenga",
            price: 5999,
            location: "2 left in your size",
            img: "🥻",
          },
        ],
        agentActions: [
          {
            agent: "Recommendation Agent",
            action: "Analyzing purchase history",
            status: "success",
          },
          {
            agent: "Recommendation Agent",
            action: "Filtering by occasion & preferences",
            status: "success",
          },
          {
            agent: "Inventory Agent",
            action: "Checking real-time stock",
            status: "success",
          },
        ],
      },
    ],
    whatsapp: [
      {
        userMsg: "Can I see earrings that match the blue kurta?",
        agentResponse:
          "Great choice! Here are 3 options that pair beautifully:",
        products: [
          {
            name: "Silver Jhumkas",
            price: 899,
            location: "Phoenix Mall (2km)",
            img: "💎",
          },
          {
            name: "Kundan Chandbalis",
            price: 1299,
            location: "Online delivery Thu",
            img: "✨",
          },
          {
            name: "Pearl Drop Earrings",
            price: 749,
            location: "Both locations",
            img: "⭐",
          },
        ],
        agentActions: [
          {
            agent: "Master Agent",
            action: "Context recalled from mobile session",
            status: "success",
          },
          {
            agent: "Recommendation Agent",
            action: "Accessory pairing analysis",
            status: "success",
          },
          {
            agent: "Inventory Agent",
            action: "Multi-location stock check",
            status: "success",
          },
        ],
      },
      {
        userMsg: "Reserve the silver jhumkas for me",
        agentResponse:
          "Done! Reserved at Counter 5 under your name. Expires tomorrow 7 PM. Want to add matching bangles? I found a gold-plated set (₹1,200) that completes the look perfectly!",
        agentActions: [
          {
            agent: "Inventory Agent",
            action: "Item reserved: Silver Jhumkas",
            status: "success",
          },
          {
            agent: "Recommendation Agent",
            action: "Suggesting complementary items",
            status: "success",
          },
          {
            agent: "Loyalty Agent",
            action: "Calculating bundle discount",
            status: "success",
          },
        ],
      },
    ],
    kiosk: [
      {
        userMsg: "*Scans QR code*",
        agentResponse:
          "Welcome back, Riya! Your reserved items are ready at Counter 3. I've also added a matching dupatta suggestion (+₹650). Would you like to try everything?",
        agentActions: [
          {
            agent: "Master Agent",
            action: "Customer identified via QR",
            status: "success",
          },
          {
            agent: "Inventory Agent",
            action: "Retrieved reserved items",
            status: "success",
          },
          {
            agent: "Recommendation Agent",
            action: "Cross-sell suggestion added",
            status: "success",
          },
        ],
      },
      {
        userMsg: "Yes! I'll try them all",
        agentResponse:
          "Perfect! Here's your summary:\n\nBlue Anarkali Set: ₹4,299\nSilver Jhumkas: ₹899\nMatching Dupatta: ₹650\n\nSubtotal: ₹5,848\nYour Gold loyalty: -₹500\nFinal Total: ₹5,348\n\nReady to checkout when you are!",
        agentActions: [
          {
            agent: "Loyalty Agent",
            action: "Applied 1000 points discount",
            status: "success",
          },
          {
            agent: "Payment Agent",
            action: "Preparing checkout flow",
            status: "success",
          },
        ],
      },
    ],
  };

  const addMessage = (sender, text, products = [], actions = []) => {
    const newMessage = {
      id: Date.now(),
      sender,
      text,
      products,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, newMessage]);

    if (actions.length > 0) {
      setTimeout(() => {
        setAgentActivity((prev) => [...actions, ...prev].slice(0, 10));
      }, 300);
    }
  };

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    addMessage("user", inputText);
    setInputText("");
    setIsTyping(true);

    const flow = conversationFlows[activeChannel];
    const currentFlow = flow[conversationStage];

    setTimeout(() => {
      setIsTyping(false);
      if (currentFlow) {
        addMessage(
          "agent",
          currentFlow.agentResponse,
          currentFlow.products || [],
          currentFlow.agentActions || []
        );
        setConversationStage((prev) => prev + 1);
      } else {
        addMessage(
          "agent",
          "I'm here to help with anything else you need!",
          []
        );
      }
    }, 1500);
  };

  const switchChannel = (channel) => {
    setActiveChannel(channel);
    setConversationStage(0);
    if (channel === "whatsapp") {
      setMessages([
        {
          id: Date.now(),
          sender: "system",
          text: "🔄 Conversation continued from mobile app",
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
      setTimeout(() => {
        addMessage(
          "agent",
          "Hey Riya! I see you were looking at that blue Anarkali. Want to complete the look with some accessories?",
          []
        );
      }, 800);
    } else if (channel === "kiosk") {
      setMessages([
        {
          id: Date.now(),
          sender: "system",
          text: "📍 In-store kiosk at Phoenix Mall",
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
      setTimeout(() => {
        addMessage(
          "agent",
          "Hi Riya! 👋 Your reserved items are ready at Counter 3!",
          []
        );
      }, 800);
    }
  };

  const renderCustomerView = () => {
    const channelIcons = {
      mobile: <Smartphone size={16} />,
      whatsapp: <MessageSquare size={16} />,
      kiosk: <Store size={16} />,
    };

    const channelNames = {
      mobile: "Mobile App",
      whatsapp: "WhatsApp",
      kiosk: "In-Store Kiosk",
    };

    return (
      <div style={{ display: "flex", height: "100%" }}>
        {/* Sidebar */}
        <div
          style={{
            width: "250px",
            backgroundColor: "#f9fafb",
            borderRight: "1px solid #e5e7eb",
            padding: "1rem",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div style={{ marginBottom: "1.5rem" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                marginBottom: "1rem",
                paddingBottom: "1rem",
                borderBottom: "1px solid #e5e7eb",
              }}
            >
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "50%",
                  background:
                    "linear-gradient(to bottom right, #a78bfa, #ec4899)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                  fontWeight: "600",
                }}
              >
                R
              </div>
              <div>
                <div style={{ fontWeight: "500", color: "#111827" }}>Riya</div>
                <div style={{ fontSize: "0.75rem", color: "#6b7280" }}>
                  Gold Member
                </div>
              </div>
            </div>
            <div
              style={{
                fontSize: "0.75rem",
                color: "#6b7280",
                marginBottom: "0.25rem",
              }}
            >
              Loyalty Points
            </div>
            <div
              style={{
                fontSize: "1.125rem",
                fontWeight: "600",
                color: "#9333ea",
              }}
            >
              1250
            </div>
          </div>

          <div style={{ marginBottom: "1rem" }}>
            <div
              style={{
                fontSize: "0.75rem",
                fontWeight: "600",
                color: "#6b7280",
                textTransform: "uppercase",
                marginBottom: "0.5rem",
              }}
            >
              Channels
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.25rem",
              }}
            >
              {["mobile", "whatsapp", "kiosk"].map((channel) => (
                <button
                  key={channel}
                  onClick={() => switchChannel(channel)}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    padding: "0.625rem 0.75rem",
                    borderRadius: "0.5rem",
                    fontSize: "0.875rem",
                    border: "none",
                    cursor: "pointer",
                    backgroundColor:
                      activeChannel === channel ? "#f3e8ff" : "transparent",
                    color: activeChannel === channel ? "#7c3aed" : "#4b5563",
                    fontWeight: activeChannel === channel ? "500" : "normal",
                    transition: "all 0.2s",
                  }}
                >
                  {channelIcons[channel]}
                  <span>{channelNames[channel]}</span>
                </button>
              ))}
            </div>
          </div>

          <div
            style={{
              marginTop: "auto",
              paddingTop: "1rem",
              borderTop: "1px solid #e5e7eb",
            }}
          >
            <div
              style={{
                fontSize: "0.75rem",
                color: "#6b7280",
                marginBottom: "0.5rem",
              }}
            >
              Demo Instructions
            </div>
            <div
              style={{
                fontSize: "0.75rem",
                color: "#4b5563",
                lineHeight: "1.5",
              }}
            >
              Switch channels to see context persistence. Use quick actions or
              type your own messages.
            </div>
          </div>
        </div>

        {/* Main Chat Area */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            backgroundColor: "white",
          }}
        >
          <div
            style={{
              background: "linear-gradient(to right, #9333ea, #ec4899)",
              color: "white",
              padding: "1rem 1.5rem",
              boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                }}
              >
                {channelIcons[activeChannel]}
                <div>
                  <div style={{ fontWeight: "600", fontSize: "0.95rem" }}>
                    StyleCompanion AI
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "#e9d5ff" }}>
                    {channelNames[activeChannel]}
                  </div>
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  fontSize: "0.75rem",
                  backgroundColor: "rgba(255,255,255,0.2)",
                  padding: "0.375rem 0.75rem",
                  borderRadius: "9999px",
                }}
              >
                <div
                  style={{
                    width: "8px",
                    height: "8px",
                    backgroundColor: "#4ade80",
                    borderRadius: "50%",
                  }}
                ></div>
                <span>Active</span>
              </div>
            </div>
          </div>

          <div
            style={{
              flex: 1,
              overflowY: "auto",
              padding: "1.5rem",
              backgroundColor: "#f9fafb",
            }}
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                style={{
                  display: "flex",
                  justifyContent:
                    msg.sender === "user" ? "flex-end" : "flex-start",
                  marginBottom: "1rem",
                }}
              >
                {msg.sender === "system" ? (
                  <div
                    style={{
                      width: "100%",
                      display: "flex",
                      justifyContent: "center",
                    }}
                  >
                    <div
                      style={{
                        backgroundColor: "#dbeafe",
                        color: "#1e40af",
                        padding: "0.5rem 1rem",
                        borderRadius: "9999px",
                        fontSize: "0.75rem",
                        fontWeight: "500",
                      }}
                    >
                      {msg.text}
                    </div>
                  </div>
                ) : (
                  <div style={{ maxWidth: "450px" }}>
                    <div
                      style={{
                        borderRadius: "1rem",
                        padding: "0.75rem 1rem",
                        fontSize: "0.875rem",
                        lineHeight: "1.5",
                        backgroundColor:
                          msg.sender === "user" ? "#9333ea" : "white",
                        color: msg.sender === "user" ? "white" : "#1f2937",
                        boxShadow:
                          msg.sender === "agent"
                            ? "0 1px 2px rgba(0,0,0,0.05)"
                            : "none",
                        border:
                          msg.sender === "agent" ? "1px solid #f3f4f6" : "none",
                        borderBottomRightRadius:
                          msg.sender === "user" ? "0.25rem" : "1rem",
                        borderBottomLeftRadius:
                          msg.sender === "agent" ? "0.25rem" : "1rem",
                      }}
                    >
                      <div style={{ whiteSpace: "pre-line" }}>{msg.text}</div>

                      {msg.products && msg.products.length > 0 && (
                        <div
                          style={{
                            marginTop: "0.75rem",
                            display: "flex",
                            flexDirection: "column",
                            gap: "0.5rem",
                          }}
                        >
                          {msg.products.map((product, idx) => (
                            <div
                              key={idx}
                              style={{
                                backgroundColor: "#f9fafb",
                                borderRadius: "0.5rem",
                                padding: "0.75rem",
                                border: "1px solid #e5e7eb",
                              }}
                            >
                              <div
                                style={{
                                  display: "flex",
                                  alignItems: "flex-start",
                                  gap: "0.75rem",
                                }}
                              >
                                <div style={{ fontSize: "1.5rem" }}>
                                  {product.img}
                                </div>
                                <div style={{ flex: 1 }}>
                                  <div
                                    style={{
                                      fontWeight: "500",
                                      color: "#111827",
                                      fontSize: "0.875rem",
                                    }}
                                  >
                                    {product.name}
                                  </div>
                                  <div
                                    style={{
                                      color: "#9333ea",
                                      fontWeight: "600",
                                      fontSize: "0.875rem",
                                    }}
                                  >
                                    ₹{product.price}
                                  </div>
                                  <div
                                    style={{
                                      fontSize: "0.75rem",
                                      color: "#6b7280",
                                      marginTop: "0.25rem",
                                    }}
                                  >
                                    {product.location}
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    <div
                      style={{
                        fontSize: "0.75rem",
                        color: "#9ca3af",
                        marginTop: "0.25rem",
                        textAlign: msg.sender === "user" ? "right" : "left",
                      }}
                    >
                      {msg.timestamp}
                    </div>
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div style={{ display: "flex", justifyContent: "flex-start" }}>
                <div
                  style={{
                    backgroundColor: "white",
                    borderRadius: "1rem",
                    borderBottomLeftRadius: "0.25rem",
                    padding: "0.75rem 1rem",
                    boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
                    border: "1px solid #f3f4f6",
                  }}
                >
                  <div style={{ display: "flex", gap: "0.25rem" }}>
                    <div
                      style={{
                        width: "8px",
                        height: "8px",
                        backgroundColor: "#9ca3af",
                        borderRadius: "50%",
                        animation: "bounce 1s infinite",
                      }}
                    ></div>
                    <div
                      style={{
                        width: "8px",
                        height: "8px",
                        backgroundColor: "#9ca3af",
                        borderRadius: "50%",
                        animation: "bounce 1s infinite 0.1s",
                      }}
                    ></div>
                    <div
                      style={{
                        width: "8px",
                        height: "8px",
                        backgroundColor: "#9ca3af",
                        borderRadius: "50%",
                        animation: "bounce 1s infinite 0.2s",
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {conversationStage <
            (conversationFlows[activeChannel]?.length || 0) && (
            <div
              style={{
                padding: "0.75rem 1.5rem",
                backgroundColor: "white",
                borderTop: "1px solid #e5e7eb",
              }}
            >
              <div
                style={{
                  fontSize: "0.75rem",
                  color: "#6b7280",
                  marginBottom: "0.5rem",
                }}
              >
                Quick Actions
              </div>
              <button
                onClick={() => {
                  setInputText(
                    conversationFlows[activeChannel][conversationStage].userMsg
                  );
                  setTimeout(() => handleSendMessage(), 100);
                }}
                style={{
                  padding: "0.375rem 0.75rem",
                  backgroundColor: "#f3e8ff",
                  color: "#7c3aed",
                  borderRadius: "9999px",
                  fontSize: "0.75rem",
                  fontWeight: "500",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                {conversationFlows[activeChannel][conversationStage].userMsg}
              </button>
            </div>
          )}

          <div
            style={{
              borderTop: "1px solid #e5e7eb",
              backgroundColor: "white",
              padding: "1rem 1.5rem",
            }}
          >
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                placeholder="Type a message..."
                style={{
                  flex: 1,
                  padding: "0.625rem 1rem",
                  border: "1px solid #d1d5db",
                  borderRadius: "9999px",
                  fontSize: "0.875rem",
                  outline: "none",
                }}
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputText.trim()}
                style={{
                  padding: "0.625rem 1.5rem",
                  backgroundColor: "#9333ea",
                  color: "white",
                  borderRadius: "9999px",
                  fontWeight: "500",
                  border: "none",
                  cursor: inputText.trim() ? "pointer" : "not-allowed",
                  fontSize: "0.875rem",
                  opacity: inputText.trim() ? 1 : 0.5,
                }}
              >
                Send
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderAgentDashboard = () => {
    const stats = [
      {
        label: "Active Conversations",
        value: "247",
        icon: <Users size={20} />,
        color: "#3b82f6",
      },
      {
        label: "Avg Response Time",
        value: "1.8s",
        icon: <Clock size={20} />,
        color: "#10b981",
      },
      {
        label: "Conversion Rate",
        value: "34.2%",
        icon: <TrendingUp size={20} />,
        color: "#9333ea",
      },
      {
        label: "Orders Today",
        value: "89",
        icon: <ShoppingBag size={20} />,
        color: "#ec4899",
      },
    ];

    return (
      <div
        style={{
          height: "100%",
          overflowY: "auto",
          backgroundColor: "#f9fafb",
          padding: "1.5rem",
        }}
      >
        <div style={{ marginBottom: "1.5rem" }}>
          <h2
            style={{
              fontSize: "1.5rem",
              fontWeight: "bold",
              color: "#111827",
              margin: 0,
            }}
          >
            Agent Activity Dashboard
          </h2>
          <p
            style={{
              fontSize: "0.875rem",
              color: "#6b7280",
              marginTop: "0.25rem",
            }}
          >
            Real-time monitoring of StyleCompanion AI orchestration
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "1rem",
            marginBottom: "1.5rem",
          }}
        >
          {stats.map((stat, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: "white",
                borderRadius: "0.75rem",
                padding: "1rem",
                boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
                border: "1px solid #f3f4f6",
              }}
            >
              <div
                style={{
                  padding: "0.5rem",
                  borderRadius: "0.5rem",
                  backgroundColor: `${stat.color}15`,
                  color: stat.color,
                  display: "inline-block",
                  marginBottom: "0.5rem",
                }}
              >
                {stat.icon}
              </div>
              <div
                style={{
                  fontSize: "1.5rem",
                  fontWeight: "bold",
                  color: "#111827",
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontSize: "0.75rem",
                  color: "#6b7280",
                  marginTop: "0.25rem",
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            backgroundColor: "white",
            borderRadius: "0.75rem",
            boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
            border: "1px solid #f3f4f6",
            padding: "1.5rem",
            marginBottom: "1.5rem",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              marginBottom: "1rem",
            }}
          >
            <Activity size={20} style={{ color: "#9333ea" }} />
            <h3 style={{ fontWeight: "600", color: "#111827", margin: 0 }}>
              Live Agent Activity Stream
            </h3>
          </div>

          <div>
            {agentActivity.length === 0 ? (
              <div
                style={{
                  textAlign: "center",
                  padding: "2rem 0",
                  color: "#9ca3af",
                  fontSize: "0.875rem",
                }}
              >
                Start a conversation to see agent orchestration in action
              </div>
            ) : (
              agentActivity.map((activity, idx) => (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "0.75rem",
                    padding: "0.75rem",
                    backgroundColor: "#f9fafb",
                    borderRadius: "0.5rem",
                    border: "1px solid #e5e7eb",
                    marginBottom: "0.75rem",
                  }}
                >
                  <div
                    style={{
                      marginTop: "0.125rem",
                      color:
                        activity.status === "success" ? "#10b981" : "#ef4444",
                    }}
                  >
                    {activity.status === "success" ? (
                      <CheckCircle size={20} />
                    ) : (
                      <XCircle size={20} />
                    )}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontWeight: "500",
                        fontSize: "0.875rem",
                        color: "#111827",
                      }}
                    >
                      {activity.agent}
                    </div>
                    <div style={{ fontSize: "0.875rem", color: "#4b5563" }}>
                      {activity.action}
                    </div>
                    <div
                      style={{
                        fontSize: "0.75rem",
                        color: "#9ca3af",
                        marginTop: "0.25rem",
                      }}
                    >
                      {new Date().toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                        second: "2-digit",
                      })}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div
          style={{
            backgroundColor: "white",
            borderRadius: "0.75rem",
            boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
            border: "1px solid #f3f4f6",
            padding: "1.5rem",
          }}
        >
          <h3
            style={{
              fontWeight: "600",
              color: "#111827",
              marginBottom: "1rem",
            }}
          >
            Agent Architecture
          </h3>
          <div>
            {[
              {
                name: "Master Sales Agent",
                role: "Conversation orchestration & context management",
                status: "active",
              },
              {
                name: "Recommendation Agent",
                role: "ML-driven product suggestions",
                status: "active",
              },
              {
                name: "Inventory Agent",
                role: "Real-time stock checking",
                status: "active",
              },
              {
                name: "Payment Agent",
                role: "Transaction processing",
                status: "active",
              },
              {
                name: "Loyalty Agent",
                role: "Points & offers calculation",
                status: "active",
              },
              {
                name: "Fulfillment Agent",
                role: "Delivery scheduling",
                status: "active",
              },
              {
                name: "Post-Purchase Agent",
                role: "Returns & feedback",
                status: "idle",
              },
            ].map((agent, idx) => (
              <div
                key={idx}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "0.75rem",
                  backgroundColor: "#f9fafb",
                  borderRadius: "0.5rem",
                  marginBottom: "0.75rem",
                }}
              >
                <div>
                  <div
                    style={{
                      fontWeight: "500",
                      fontSize: "0.875rem",
                      color: "#111827",
                    }}
                  >
                    {agent.name}
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "#6b7280" }}>
                    {agent.role}
                  </div>
                </div>
                <div
                  style={{
                    padding: "0.25rem 0.5rem",
                    borderRadius: "9999px",
                    fontSize: "0.75rem",
                    fontWeight: "500",
                    backgroundColor:
                      agent.status === "active" ? "#d1fae5" : "#f3f4f6",
                    color: agent.status === "active" ? "#065f46" : "#6b7280",
                  }}
                >
                  {agent.status}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div
      style={{
        width: "100%",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "white",
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      }}
    >
      <div
        style={{
          background: "linear-gradient(to right, #9333ea, #a855f7, #ec4899)",
          color: "white",
          padding: "1rem 1.5rem",
          boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <h1 style={{ fontSize: "1.25rem", fontWeight: "bold", margin: 0 }}>
              StyleCompanion AI
            </h1>
            <p
              style={{
                fontSize: "0.875rem",
                color: "#e9d5ff",
                margin: "0.25rem 0 0 0",
              }}
            >
              Omnichannel Conversational Sales Agent
            </p>
          </div>
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <button
              onClick={() => setActiveView("customer")}
              style={{
                padding: "0.5rem 1rem",
                borderRadius: "0.5rem",
                fontSize: "0.875rem",
                fontWeight: "500",
                border: "none",
                cursor: "pointer",
                backgroundColor:
                  activeView === "customer" ? "white" : "rgba(255,255,255,0.2)",
                color: activeView === "customer" ? "#9333ea" : "white",
                boxShadow:
                  activeView === "customer"
                    ? "0 4px 6px rgba(0,0,0,0.1)"
                    : "none",
              }}
            >
              Customer View
            </button>
            <button
              onClick={() => setActiveView("dashboard")}
              style={{
                padding: "0.5rem 1rem",
                borderRadius: "0.5rem",
                fontSize: "0.875rem",
                fontWeight: "500",
                border: "none",
                cursor: "pointer",
                backgroundColor:
                  activeView === "dashboard"
                    ? "white"
                    : "rgba(255,255,255,0.2)",
                color: activeView === "dashboard" ? "#9333ea" : "white",
                boxShadow:
                  activeView === "dashboard"
                    ? "0 4px 6px rgba(0,0,0,0.1)"
                    : "none",
              }}
            >
              Agent Dashboard
            </button>
          </div>
        </div>
      </div>

      <div style={{ flex: 1, overflow: "hidden" }}>
        {activeView === "customer"
          ? renderCustomerView()
          : renderAgentDashboard()}
      </div>
    </div>
  );
};

export default StyleCompanionDemo;