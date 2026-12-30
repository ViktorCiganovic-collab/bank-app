
# NordKrona Bank App 🏦

A modern, cross-platform mobile banking application for **Android** and **iOS**, inspired by clean Scandinavian financial design (Nordea, SEB).

> **Status:** Work in progress — currently building the authentication screens (`Home`, `Login`, `Signup`) and preparing the `MyPages` dashboard.

## Features
- Cross-platform mobile UI built with **React Native** and **Expo**
- Clean Scandinavian visual identity with frosted glassmorphism inputs (`rgba`) and dark-navy backgrounds
- Seamless navigation using **Stack Navigator** and **Bottom Tab Navigator**
- Dedicated **Home**, **Login**, and **Signup** flows
- Secure authentication and authorization powered by a custom **.NET 9** backend API (JWT)

## Tech Stack

### Mobile Frontend
- **React Native** (with **Expo**)
- **React Navigation** (`@react-navigation/stack` & bottom tabs)
- **Axios** — HTTP client for communicating with the backend API and fetching accounts and balance
- **@expo/vector-icons (Ionicons)** — clean, consistent iconography
- **Expo Status Bar** — light/dark system bar control

### Backend
- **.NET 9 Web API** — handles user registration, authentication, and authorization (JWT)

## Preview images of app

| Preview 1 | Preview 2 |
| :---: | :---: |
| <img src="media/preview1.jpg" alt="Bank app preview 1" width="220" /> | <img src="media/Preview5.jpeg" alt="Bank app preview 2" width="220" /> |
| **Preview 3** | **Preview 4** |
| <img src="media/preview3.jpg" alt="Bank app preview 3" width="220" /> | <img src="media/preview4.jpg" alt="Bank app preview 4" width="220" /> |