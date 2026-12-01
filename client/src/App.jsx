import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import Home from "./Home";
import Ads from "./Components/ads/Ads";
import ProtectedRoute from "./Components/ProtectedRoute";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import Register from "./Components/users/Register";
import Login from "./Components/users/Login";
import AdDetails from "./Components/ads/AdDetails";
import AdForm from "./Components/ads/AdForm";
import AdEdit from "./Components/ads/AdEdit";
import Users from "./Components/users/Users";
import Profile from "./Components/users/Profile";
import EditProfile from "./Components/users/EditProfile";
import PublicRoute from "./Components/PublicRoute";
import AboutWonderland from "./Components/AboutWonderland";
import RockScissorsPaperPage from "./Games/RockScissorsPaper/RockScissorsPaper";
import GuessNumberPage from "./Games/GuessNumber/GuessNumber";
import CapitalsPage from "./Games/Capitals/Capitals";
import CryptogramPage from "./Games/Cryptogram/Cryptogram";
import Crazy100Page from "./Games/Crazy100/Crazy100";
import MemoryCardsPage from "./Games/MemoryCards/MemoryCards";
import NimPage from "./Games/Nim/Nim";
import HappyFlowerPage from "./Games/HappyFlower/HappyFlower";
import XOPage from "./Games/XO/XO";
import KukuKubePage from "./Games/KukuKube/KukuKube";
import TripleEmojiMatchPage from "./Games/TripleEmojiMatch/TripleEmojiMatch";
import PidokuPage from "./Games/Pidoku/Pidoku";
import CounterPage from "./Games/Counter/Counter";
import PuzzlePage from "./Games/Puzzle/Puzzle";
import BingoPage from "./Games/Bingo/Bingo";
import TugOfWarPage from "./Games/TugOfWar/TugOfWar";
import MazePage from "./Games/Maze/Maze";
import BirdHunterPage from "./Games/BirdHunter/BirdHunter";
import ReversiPage from "./Games/Reversi/Reversi";
import SnakePage from "./Games/Snake/Snake";
import BlackJackPage from "./Games/BlackJack/BlackJack";

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [ads, setAds] = useState([]);
  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null);
  const [passwordError, setPasswordError] = useState("");
  const [isAuthChecked, setIsAuthChecked] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isCreatingAd, setIsCreatingAd] = useState(false);
  const [isAdEditing, setIsAdEditing] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isProfileEditing, setIsProfileEditing] = useState(false);
  const [youShouldLoginMessage, setYouShouldLoginMessage] = useState(false);
  const [userCount, setUserCount] = useState(null);
  const [flash, setFlash] = useState(null);
  const [rankedUsers, setRankedUsers] = useState([]);
  const [totalPoint, setTotalPoint] = useState(0);
  const [theme, setTheme] = useState("Blue");

  const updateTotalPoint = async (i) => {
    const newTotal = totalPoint + i;
    setTotalPoint(newTotal);
    try {
      const res = await fetch("/users/update-points", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ points: i }), // sending the increment value (i)
      });
      const updatedUser = await res.json();
      setFlash(updatedUser.message);
      if (res.ok) {
        setCurrentUser(updatedUser.user);
      }
      const res2 = await fetch("/users/topUsers");
      const topUsers = await res2.json();
      setRankedUsers(topUsers);
    } catch (err) {
      console.log(err);
    }
  };
  useEffect(() => {
    const restoreUser = async () => {
      try {
        const res = await fetch("/current-user", {
          credentials: "include",
        });
        if (!res.ok) throw new Error("Failed to fetch user");
        const data = await res.json();
        if (data.user) {
          setCurrentUser(data.user);
        }
      } catch (err) {
        console.error("Failed to restore user");
      } finally {
        setIsAuthChecked(true);
      }
    };
    restoreUser();
  }, []);
  useEffect(() => {
    if (flash) {
      const timer = setTimeout(() => {
        setFlash(null);
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [flash]);
  // Themes:
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "Blue") {
      root.style.setProperty("--primary", "#52bcfd");
      root.style.setProperty("--secondary", "#3a6296");
      root.style.setProperty("--background", "#e2fbff");
    }
    if (theme === "Red") {
      root.style.setProperty("--primary", "#ff8989");
      root.style.setProperty("--secondary", "#c34751");
      root.style.setProperty("--background", "#ffeaea");
    }
    if (theme === "Green") {
      root.style.setProperty("--primary", "#30e791");
      root.style.setProperty("--secondary", "#317e5a");
      root.style.setProperty("--background", "#dbffe5");
    }
  }, [theme]);
  return (
    <div className="App d-flex flex-column min-vh-100">
      {flash && <div className={`flash-message ${flash.type}`}>{flash}</div>}
      <BrowserRouter>
        <Navbar
          currentUser={currentUser}
          setCurrentUser={setCurrentUser}
          ads={ads}
          setAds={setAds}
          users={users}
          setUsers={setUsers}
          error={error}
          setError={setError}
          isAuthChecked={isAuthChecked}
          isDeleting={isDeleting}
          setIsDeleting={setIsDeleting}
          isLoggingOut={isLoggingOut}
          setIsLoggingOut={setIsLoggingOut}
          userCount={userCount}
          setUserCount={setUserCount}
          setFlash={setFlash}
          isProfileEditing={isProfileEditing}
          isAdEditing={isAdEditing}
          isCreatingAd={isCreatingAd}
          setIsCreatingAd={setIsCreatingAd}
          theme={theme}
          setTheme={setTheme}
        />
        <Ads
          ads={ads}
          setAds={setAds}
          currentUser={currentUser}
          isLoggingOut={isLoggingOut}
          isProfileEditing={isProfileEditing}
          isCreatingAd={isCreatingAd}
          isDeleting={isDeleting}
          isAdEditing={isAdEditing}
          error={error}
        />
        <Routes>
          <Route
            path="/newAd"
            element={
              <ProtectedRoute
                currentUser={currentUser}
                isAuthChecked={isAuthChecked}
              >
                <AdForm
                  error={error}
                  setError={setError}
                  currentUser={currentUser}
                  onAdCreated={(newAd) => {
                    setAds((currAds) => [newAd, ...currAds]);
                  }}
                  setFlash={setFlash}
                  setIsCreatingAd={setIsCreatingAd}
                />
              </ProtectedRoute>
            }
          />
        </Routes>
        <Routes>
          {!isLoggingOut && (
            <Route
              path="/"
              element={
                <Home
                  ads={ads}
                  setAds={setAds}
                  currentUser={currentUser}
                  setCurrentUser={setCurrentUser}
                  isLoggingOut={isLoggingOut}
                  youShouldLoginMessage={youShouldLoginMessage}
                  setYouShouldLoginMessage={setYouShouldLoginMessage}
                  setError={setError}
                  setFlash={setFlash}
                  rankedUsers={rankedUsers}
                  setRankedUsers={setRankedUsers}
                  totalPoint={totalPoint}
                  setTotalPoint={setTotalPoint}
                  updateTotalPoint={updateTotalPoint}
                />
              }
            />
          )}
          <Route
            path="/profile"
            element={
              <ProtectedRoute
                currentUser={currentUser}
                isAuthChecked={isAuthChecked}
              >
                <Profile
                  currentUser={currentUser}
                  error={error}
                  setError={setError}
                  setIsProfileEditing={setIsProfileEditing}
                  isLoggingOut={isLoggingOut}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/edit-profile"
            element={
              <ProtectedRoute
                currentUser={currentUser}
                isAuthChecked={isAuthChecked}
              >
                <EditProfile
                  setCurrentUser={setCurrentUser}
                  setFlash={setFlash}
                  setIsProfileEditing={setIsProfileEditing}
                  error={error}
                  passwordError={passwordError}
                  setError={setError}
                  setPasswordError={setPasswordError}
                />
              </ProtectedRoute>
            }
          />
          <Route element={<PublicRoute currentUser={currentUser} />}>
            <Route
              path="/register"
              element={
                <Register
                  currentUser={currentUser}
                  error={error}
                  setError={setError}
                  onRegister={(user) => setCurrentUser(user)}
                  setUserCount={setUserCount}
                  setFlash={setFlash}
                />
              }
            />
            <Route
              path="/login"
              element={
                <Login
                  currentUser={currentUser}
                  error={error}
                  setError={setError}
                  onLogin={(user) => setCurrentUser(user)}
                  youShouldLoginMessage={youShouldLoginMessage}
                  setYouShouldLoginMessage={setYouShouldLoginMessage}
                  setFlash={setFlash}
                />
              }
            />
          </Route>
          <Route
            path="/ads/:id"
            element={
              <ProtectedRoute
                currentUser={currentUser}
                isAuthChecked={isAuthChecked}
              >
                <AdDetails
                  error={error}
                  setError={setError}
                  isDeleting={isDeleting}
                  setIsDeleting={setIsDeleting}
                  currentUser={currentUser}
                  setFlash={setFlash}
                  setIsAdEditing={setIsAdEditing}
                  isLoggingOut={isLoggingOut}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/ads/:id/edit"
            element={
              <AdEdit
                error={error}
                setError={setError}
                setFlash={setFlash}
                setIsAdEditing={setIsAdEditing}
              />
            }
          />
          <Route
            path="/users"
            element={
              <ProtectedRoute
                currentUser={currentUser}
                isAuthChecked={isAuthChecked}
              >
                <Users
                  users={users}
                  setUsers={setUsers}
                  error={error}
                  setError={setError}
                  isLoggingOut={isLoggingOut}
                  isDeleting={isDeleting}
                  setIsDeleting={setIsDeleting}
                  currentUser={currentUser}
                />
              </ProtectedRoute>
            }
          />
          {!isLoggingOut && (
            <Route path="/about-wonderland" element={<AboutWonderland />} />
          )}
          <Route
            path="/rock-scissors-paper"
            element={
              <ProtectedRoute
                currentUser={currentUser}
                isAuthChecked={isAuthChecked}
              >
                <RockScissorsPaperPage
                  updateTotalPoint={updateTotalPoint}
                  currentUser={currentUser}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/guess-number"
            element={
              <ProtectedRoute
                currentUser={currentUser}
                isAuthChecked={isAuthChecked}
              >
                <GuessNumberPage
                  updateTotalPoint={updateTotalPoint}
                  currentUser={currentUser}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/capitals"
            element={
              <ProtectedRoute
                currentUser={currentUser}
                isAuthChecked={isAuthChecked}
              >
                <CapitalsPage
                  updateTotalPoint={updateTotalPoint}
                  currentUser={currentUser}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/cryptogram"
            element={
              <ProtectedRoute
                currentUser={currentUser}
                isAuthChecked={isAuthChecked}
              >
                <CryptogramPage
                  updateTotalPoint={updateTotalPoint}
                  currentUser={currentUser}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/crazy-100"
            element={
              <ProtectedRoute
                currentUser={currentUser}
                isAuthChecked={isAuthChecked}
              >
                <Crazy100Page
                  updateTotalPoint={updateTotalPoint}
                  currentUser={currentUser}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/memory-cards"
            element={
              <ProtectedRoute
                currentUser={currentUser}
                isAuthChecked={isAuthChecked}
              >
                <MemoryCardsPage
                  updateTotalPoint={updateTotalPoint}
                  currentUser={currentUser}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/nim"
            element={
              <ProtectedRoute
                currentUser={currentUser}
                isAuthChecked={isAuthChecked}
              >
                <NimPage
                  updateTotalPoint={updateTotalPoint}
                  currentUser={currentUser}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/happy-flower"
            element={
              <ProtectedRoute
                currentUser={currentUser}
                isAuthChecked={isAuthChecked}
              >
                <HappyFlowerPage
                  updateTotalPoint={updateTotalPoint}
                  currentUser={currentUser}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/xo"
            element={
              <ProtectedRoute
                currentUser={currentUser}
                isAuthChecked={isAuthChecked}
              >
                <XOPage
                  updateTotalPoint={updateTotalPoint}
                  currentUser={currentUser}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/kuku-kube"
            element={
              <ProtectedRoute
                currentUser={currentUser}
                isAuthChecked={isAuthChecked}
              >
                <KukuKubePage
                  updateTotalPoint={updateTotalPoint}
                  currentUser={currentUser}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/triple-emoji-match"
            element={
              <ProtectedRoute
                currentUser={currentUser}
                isAuthChecked={isAuthChecked}
              >
                <TripleEmojiMatchPage
                  updateTotalPoint={updateTotalPoint}
                  currentUser={currentUser}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/pidoku"
            element={
              <ProtectedRoute
                currentUser={currentUser}
                isAuthChecked={isAuthChecked}
              >
                <PidokuPage
                  updateTotalPoint={updateTotalPoint}
                  currentUser={currentUser}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/counter"
            element={
              <ProtectedRoute
                currentUser={currentUser}
                isAuthChecked={isAuthChecked}
              >
                <CounterPage
                  updateTotalPoint={updateTotalPoint}
                  currentUser={currentUser}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/puzzle"
            element={
              <ProtectedRoute
                currentUser={currentUser}
                isAuthChecked={isAuthChecked}
              >
                <PuzzlePage
                  updateTotalPoint={updateTotalPoint}
                  currentUser={currentUser}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/bingo"
            element={
              <ProtectedRoute
                currentUser={currentUser}
                isAuthChecked={isAuthChecked}
              >
                <BingoPage
                  updateTotalPoint={updateTotalPoint}
                  currentUser={currentUser}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/reversi"
            element={
              <ProtectedRoute
                currentUser={currentUser}
                isAuthChecked={isAuthChecked}
              >
                <ReversiPage
                  updateTotalPoint={updateTotalPoint}
                  currentUser={currentUser}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/snake"
            element={
              <ProtectedRoute
                currentUser={currentUser}
                isAuthChecked={isAuthChecked}
              >
                <SnakePage
                  updateTotalPoint={updateTotalPoint}
                  currentUser={currentUser}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/tug-of-war"
            element={
              <ProtectedRoute
                currentUser={currentUser}
                isAuthChecked={isAuthChecked}
              >
                <TugOfWarPage
                  updateTotalPoint={updateTotalPoint}
                  currentUser={currentUser}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/maze"
            element={
              <ProtectedRoute
                currentUser={currentUser}
                isAuthChecked={isAuthChecked}
              >
                <MazePage
                  updateTotalPoint={updateTotalPoint}
                  currentUser={currentUser}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/bird-hunter"
            element={
              <ProtectedRoute
                currentUser={currentUser}
                isAuthChecked={isAuthChecked}
              >
                <BirdHunterPage
                  updateTotalPoint={updateTotalPoint}
                  currentUser={currentUser}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/blackJack"
            element={
              <ProtectedRoute
                currentUser={currentUser}
                isAuthChecked={isAuthChecked}
              >
                <BlackJackPage
                  updateTotalPoint={updateTotalPoint}
                  currentUser={currentUser}
                />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
      <Footer className="mt-auto" />
    </div>
  );
}

export default App;
