import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import axios from "../../utils/axiosInstance";
import { useNavigate } from "react-router-dom";

const ListPost = () => {
  const [loading, setLoading] = useState(false);
  const [posts, setPosts] = useState([]);
  const [totalPage, setTotalPage] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageCount, setPageCount] = useState([]);
  const [searchValue, setSearchValue] = useState("");

  const navigate = useNavigate();

  // 🔹 Fetch posts (search + pagination)
  useEffect(() => {
    const getPosts = async () => {
      try {
        setLoading(true);

        const response = await axios.get(
          `/posts?page=${currentPage}&q=${searchValue}`
        );

        setPosts(response.data.data.posts);
        setTotalPage(response.data.data.pages);
      } catch (error) {
        toast.error(error.response?.data?.message || "Error", {
          position: "top-right",
          autoClose: true,
        });
      } finally {
        setLoading(false);
      }
    };

    getPosts();
  }, [currentPage, searchValue]); // ✅ FIXED

  // 🔹 Pagination buttons
  useEffect(() => {
    if (totalPage > 1) {
      setPageCount(Array.from({ length: totalPage }, (_, i) => i + 1));
    } else {
      setPageCount([]);
    }
  }, [totalPage]);

  // 🔹 Search handler
  const handleSearch = (e) => {
    setSearchValue(e.target.value);
    setCurrentPage(1); // ✅ IMPORTANT
  };

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage((prev) => prev - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPage) setCurrentPage((prev) => prev + 1);
  };

  return (
    <div>
      <button
        className="button button-block"
        onClick={() => navigate("/posts/new-post")}
      >
        Add New Post
      </button>

      <h2 className="table-title">Post list</h2>

      <input
        className="saerch-input"
        type="text"
        placeholder="Search here"
        value={searchValue}
        onChange={handleSearch}
      />

      <div className="flexbox-container wrap">
        {loading ? (
          "Loading..."
        ) : (
          posts.map((post) => (
            <div
              className="post-card"
              key={post._id}
              onClick={() => navigate(`/posts/detail-post/${post._id}`)}
            >
              <h4 className="card-title">{post.title}</h4>
              <p className="card-desc">
                {post.desc?.substring(0, 50)}
              </p>
            </div>
          ))
        )}
      </div>

      {pageCount.length > 0 && (
        <div className="pag-container">
          <button
            className="pag-button"
            onClick={handlePrev}
            disabled={currentPage === 1}
          >
            prev
          </button>

          {pageCount.map((page) => (
            <button
              key={page}
              className="pag-button"
              onClick={() => setCurrentPage(page)}
              style={{
                backgroundColor: currentPage === page ? "#CCC" : "",
              }}
            >
              {page}
            </button>
          ))}

          <button
            className="pag-button"
            onClick={handleNext}
            disabled={currentPage === totalPage}
          >
            next
          </button>
        </div>
      )}
    </div>
  );
};

export default ListPost;
