import { useState, useEffect } from "react";
import NationCard from './components/NationCard';
import './App.css';

function App(){
  const [currentView, setCurrentView] = useState("brand");
  const [selectedNation, setSelectedNation] = useState(null);

  const savedUserDB = localStorage.getItem("userDB");
  const initialUserDB = savedUserDB ? JSON.parse(savedUserDB) : [
    { id: "nation", pw: "1234", name: "네셔널 관리자"},
    { id: "jinyoung", pw: "0922", name: "진영"}
  ];
  const [userDB, setUserDB] = useState(initialUserDB);

  const savedNations = localStorage.getItem("nations");
  const initialNations = savedNations ? JSON.parse(savedNations) : [
    {
      id: 1,
      name: "여성 루미 버킷백 PINK",
      imgUrl: "https://img.nstationmall.com/mall//goods/000/000/025/520/1.jpg?resize=500&updated_at=20260512112722",
      price: 59000
    },
    {
      id: 2,
      name: "크로우 소로나 쿨터치 반팔 티셔츠 G/BLUE",
      imgUrl: "https://img.nstationmall.com/mall//goods/000/000/026/188/1.jpg?resize=500&updated_at=20260512091307",
      price: 59000
    },
    {
      id: 3,
      name: "여성 샌드웨이브 4부 쇼츠 BLACK",
      imgUrl: "https://img.nstationmall.com/mall//goods/000/000/026/519/1.jpg?resize=500&updated_at=20260513115320",
      price: 79000
    },
    {
      id: 4,
      name: "키즈 미니미 빅그래픽 반팔 티셔츠 LIGHT KHAKI",
      imgUrl: "https://img.nstationmall.com/mall//goods/000/000/026/014/1.jpg?resize=500&updated_at=20260513101214",
      price: 49000
    },
    {
      id: 5,
      name: "온더고 V2 BLACK",
      imgUrl: "https://img.nstationmall.com/mall//goods/000/000/025/570/1.jpg?resize=500&updated_at=20260512115252",
      price: 79000
    },
    {
      id: 6,
      name: "데님 볼캡 BLUE",
      imgUrl: "https://img.nstationmall.com/mall//goods/000/000/026/348/1.jpg?resize=500&updated_at=20260508185210",
      price: 49000
    },
  ];

  const [nations, setNations] = useState(initialNations);

  const savedLoginUser = localStorage.getItem("loggedInUser");
  const initialLoginUser = savedLoginUser ? JSON.parse(savedLoginUser) : null;
  const [loggedInUser, setLoggedInUser] = useState(initialLoginUser);

  useEffect (() => {
    localStorage.setItem("userDB", JSON.stringify(userDB));
  }, [userDB]);

  useEffect(() => {
    localStorage.setItem("nations", JSON.stringify(nations));
  }, [nations]);

  useEffect(() => {
    if (loggedInUser) {
      localStorage.setItem("loggedInUser", JSON.stringify(loggedInUser));
    }
    else {
      localStorage.removeItem("loggedInUser");
    }
  }, [loggedInUser]);

  const [inputId, setInputId] = useState("");
  const [inputPw, setInputPw] = useState("");
  const [inputName, setInputName] = useState("");

  const [newProdName, setNewProdName] = useState("");
  const [newProdPrice, setNewProdPrice] = useState("");
  const [newProdImg, setNewProdImg] = useState("");


  const handleSignup = () => {
    if (!inputId || !inputPw || !inputName) {
      return alert("정보를 모두 입력해 주세요!");
    }
    if (userDB.find((u) => u.id === inputId)) {
      return alert("이미 존재하는 아이디입니다.");
    }

    setUserDB([...userDB, { id: inputId, pw: inputPw, name: inputName}]);
    alert("가입완료! 로그인을 진행해주세요.");

    setInputId("");
    setInputPw("");
    setInputName("");
    setCurrentView("login")
  };

  const handleLogin = () => {
    const user = userDB.find((u) => u.id === inputId && u.pw === inputPw);
    if (user) {
      setLoggedInUser(user);
      setInputId("");
      setInputPw("");

      if (user.id === "nation") {
        setCurrentView("nation");
      }
      else {
        setCurrentView("brand");
      }
    }
    else {
      alert("아이디 또는 비밀번호가 틀렸습니다.");
    }
  };

  const handleRequireLogin = () => {
    alert("회원특가를 보시려면 로그인이 필요합니다.");
    setCurrentView("login");
  };

  const handleAddNation = () => {
    if (!newProdName || !newProdPrice) {
      return alert("상품명과 가격은 필수입니다!")
    }

    const newNation = {
      id: Date.now(),
      name: newProdName,
      price: Number(newProdPrice),
      imgUrl: newProdImg || "https://search.pstatic.net/common/?src=http%3A%2F%2Fshop1.phinf.naver.net%2F20251225_39%2F1766644829427A0h70_PNG%2F46777252290310138_1255848326.png&type=sc960_832"
    };

    setNations([...nations, newNation]);
    alert("새 상품이 등록되었습니다!");

    setNewProdName("");
    setNewProdPrice("");
    setNewProdImg("");
  };

  const handleDeleteNation = (targetId) => {
    setNations(nations.filter((p) => p.id !== targetId));
  };

  const openPopup = (nation) => {
    setSelectedNation(nation);
  }

  const closePopup = () => {
    setSelectedNation(null);
  };

  return (
    <div className="app-wrap">
      <header className="mall-header">
        <div className="header-box">
          <div className="header-one" onClick={() => setCurrentView("brand")}>
            <div className="header-square">네모</div>
            <h2>NATIONAL <br /> GEOGRAPHIC</h2>
          </div>
          <div className="header-two">
            <h2>내셔널지오그래픽</h2>
          </div>
        </div>

        <nav className="top-nav">
          <span className="nav-item arrow" onClick={() => setCurrentView("brand")}>BRAND ▼</span>

          {loggedInUser?.id === "nation" && (
            <span className="nav-item admin-tag" onClick={() => setCurrentView("nation")}>🛒 장바구니</span>
          )}

          {loggedInUser ? (
            <span className="nav-item" onClick={() => {setLoggedInUser(null); setCurrentView("brand")}}>LOGOUT 🔒︎</span>
          ) : (
            <span className="nav-item" onClick={() => setCurrentView("login")}>LOGIN 🔓︎</span>
          )}
        </nav>
      </header>

      <main className="main-content">
        {currentView === "brand" && (
          <div className="home-view">
            <h2 className="section-title">
              온라인 전용
            </h2>
            <div className="product-grid">
              {nations.map((nation) => (
                <NationCard
                  key={nation.id}
                  nation={nation}
                  isLoggedIn={loggedInUser !== null}
                  onRequireLogin={handleRequireLogin}
                  onOpenPopup={openPopup}
                />
              ))}
            </div>
          </div>
        )}

        {currentView === "login" && (
          <div className="auth-container">
            <h2 className="auth-title">로그인</h2>
            <label htmlFor="auth-input">아이디</label>
            <input type="text" placeholder="아이디를 입력하세요" value={inputId} onChange={(e) => setInputId(e.target.value)} className="auth-input"/>
            <label htmlFor="auth-input">비밀번호</label>
            <input type="password" placeholder="비밀번호 영문/특수문자/숫자 8~16자" value={inputPw} onChange={(e) => setInputPw(e.target.value)} className="auth-input"/>
            <button className="auth-btn black-btn" onClick={handleLogin}>로그인</button>
            <button className="auth-btn white-btn" onClick={() => setCurrentView("signup")}>회원가입</button>
          </div>
        )}

        {currentView === "signup" && (
          <div className="auth-container">
            <h2 className="auth-title">회원가입</h2>
            <label htmlFor="auth-input">아이디</label>
            <input type="text" placeholder="아이디를 입력하세요" value={inputId} onChange={(e) => setInputId(e.target.value)} className="auth-input"/>
            <label htmlFor="auth-input">비밀번호</label>
            <input type="password" placeholder="비밀번호 영문/특수문자/숫자 8~16자" value={inputPw} onChange={(e) => setInputPw(e.target.value)} className="auth-input"/>
            <label htmlFor="auth-input">이름</label>
            <input type="text" placeholder="이름을 입력하세요" value={inputName} onChange={(e) => setInputName(e.target.value)} className="auth-input"/>

            <button className="auth-btn black-btn" onClick={handleSignup}>회원가입</button>
            <button className="auth-btn white-btn" onClick={() => setCurrentView("login")}>취소하기</button>
          </div>
        )}

        {currentView === "nation" && loggedInUser?.id === "nation" && (
          <div className="admin-container">
            <h2 className="section-title">장바구니</h2>

            <div className="admin-input-box">
              <h3>새 상품 등록하기</h3>
              <input type="text" placeholder="상품명" value={newProdName} onChange={(e) => setNewProdName(e.target.value)} />
              <label htmlFor="arrow">→</label>
              <input type="text" placeholder="가격(원)" value={newProdPrice} onChange={(e) => setNewProdPrice(e.target.value)} />
              <label htmlFor="arrow">→</label>
              <input type="text" placeholder="이미지 주소(URL)" value={newProdImg} onChange={(e) => setNewProdImg(e.target.value)} />
              <button className="add-prod-btn" onClick={handleAddNation}>장바구니</button>
            </div>

            <div className="admin-list-box">
              <h3>상품 정보</h3>
              <div className="list-box">
                <h4>🏠︎ nstation</h4>
                {nations.map((nation) => (
                <div className="admin-list-item" key={nation.id}>
                  <img src={nation.imgUrl} alt="썸네일" />
                  <span>{nation.name}</span>
                  <p>{nation.price.toLocaleString()}원</p>
                  <button onClick={() => handleDeleteNation(nation.id)}>🗑︎ 삭제</button>
                </div>
              ))}
              </div>
            </div>
          </div>
        )}
      </main>

      {selectedNation && (
        <div className="modal-overlay" onClick={closePopup}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={closePopup}>X</button>
            <img src={selectedNation.imgUrl} alt={selectedNation.name} className="modal-img" />
            <div className="modal-info">
              <h2>{selectedNation.name}</h2>
              {loggedInUser ? (
                <p className="modal-price sale">
                  할인가: {(selectedNation.price * 0.9).toLocaleString()}원
                </p>
              ) : (
                <p className="modal-price">
                  정가: {selectedNation.price.toLocaleString()}원
                </p>
              )}
              <button className="buy-final-btn">구매하기</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )

}

export default App;