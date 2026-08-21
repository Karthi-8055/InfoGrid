import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Universal() {

  const navigate = useNavigate();

  const [showForm, setShowForm] = useState(false);

  const [title, setTitle] = useState("");

  const [description, setDescription] = useState("");

  const [file, setFile] = useState(null);

  const [posts, setPosts] = useState([]);

  const [selectionMode, setSelectionMode] = useState(false);

  const [selectedPosts, setSelectedPosts] = useState([]);

  /* Image Popup */
  const [selectedImage, setSelectedImage] = useState(null);

  const [zoom, setZoom] = useState(1);


  /* ============================
     UPLOAD / POST
  ============================ */

  const handlePost = async () => {

    if (!title || !description) {

      alert("Please enter title and description");

      return;

    }


    try {

      const formData = new FormData();

      formData.append(
        "title",
        title
      );

      formData.append(
        "description",
        description
      );

      formData.append(
        "department",
        "universal"
      );


      /* Add file only if selected */

      if (file) {

        formData.append(
          "image",
          file
        );

      }


      const postRes = await fetch(
        "http://localhost:5000/announcement",
        {
          method: "POST",
          body: formData
        }
      );


      if (!postRes.ok) {

        throw new Error(
          "Failed to post announcement"
        );

      }


      /* Refresh posts */

      const fetchRes = await fetch(
        "http://localhost:5000/announcement/universal"
      );

      const data =
        await fetchRes.json();

      setPosts(data);


      /* Reset */

      setTitle("");

      setDescription("");

      setFile(null);

      setShowForm(false);

    }

    catch (err) {

      console.error(err);

      alert(
        "Something went wrong while posting!"
      );

    }

  };


  /* ============================
     SELECT POSTS
  ============================ */

  const handleSelect = (
    id,
    checked
  ) => {

    if (checked) {

      setSelectedPosts(
        prev => [
          ...prev,
          id
        ]
      );

    }

    else {

      setSelectedPosts(
        prev =>
          prev.filter(
            postId =>
              postId !== id
          )
      );

    }

  };


  /* ============================
     DELETE
  ============================ */

  const deleteSelectedPosts =
    async () => {

      try {

        for (
          let id of selectedPosts
        ) {

          await fetch(
            `http://localhost:5000/announcement/delete/${id}`,
            {
              method: "DELETE"
            }
          );

        }


        const res =
          await fetch(
            "http://localhost:5000/announcement/universal"
          );

        const data =
          await res.json();

        setPosts(data);

        setSelectedPosts([]);

        setSelectionMode(false);

      }

      catch (err) {

        console.error(err);

        alert("Delete failed");

      }

    };


  /* ============================
     FETCH POSTS
  ============================ */

  useEffect(() => {

    const fetchPosts =
      async () => {

        try {

          const res =
            await fetch(
              "http://localhost:5000/announcement/universal"
            );

          const data =
            await res.json();

          setPosts(data);

        }

        catch (error) {

          console.error(
            "Failed to fetch posts:",
            error
          );

        }

      };


    fetchPosts();

  }, []);


  return (

    <div className="min-h-screen bg-gray-100 p-6">


      {/* ============================
          TOP BUTTONS
      ============================ */}

      <div className="flex justify-between items-center mb-6">

        <button
          onClick={() =>
            navigate("/departments")
          }
          className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm"
        >
          Back
        </button>


        <div className="flex gap-3">

          <button
            onClick={() =>
              setShowForm(!showForm)
            }
            className="bg-blue-500 hover:bg-blue-600 text-black font-bold px-4 py-2 rounded-lg shadow-md text-sm"
          >
            Announce
          </button>


          <button
            onClick={() =>
              setSelectionMode(
                !selectionMode
              )
            }
            className="bg-gray-800 text-white px-4 py-2 rounded text-sm"
          >
            Manage Posts
          </button>


          {selectionMode && (

            <button
              onClick={
                deleteSelectedPosts
              }
              className="bg-red-500 text-white px-4 py-2 rounded text-sm"
            >
              Delete Selected
            </button>

          )}

        </div>

      </div>


      {/* ============================
          FORM
      ============================ */}

      {showForm && (

        <div className="bg-white p-6 rounded-xl shadow-lg max-w-2xl mx-auto mt-6">

          <h2 className="text-xl font-bold mb-4 text-center">
            New Announcement From Universal
          </h2>


          {/* TITLE */}

          <input
            type="text"
            placeholder="Title"
            className="w-full border border-gray-300 p-2 rounded mb-3"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
          />


          {/* DESCRIPTION */}

          <textarea
            placeholder="Description"
            className="w-full border border-gray-300 p-2 rounded mb-3"
            rows="4"
            value={description}
            onChange={(e) =>
              setDescription(
                e.target.value
              )
            }
          />


          {/* FILE */}

          <div className="mb-3">

            <label className="block font-semibold mb-1">

              Upload Image / PDF

            </label>


            <input
              type="file"
              accept="image/*,.pdf"
              onChange={(e) =>
                setFile(
                  e.target.files[0]
                )
              }
            />

          </div>


          {/* POST BUTTON */}

          <div className="flex justify-end">

            <button
              onClick={handlePost}
              className="bg-blue-500 hover:bg-blue-600 text-black font-bold px-6 py-2 rounded-lg"
            >
              Post
            </button>

          </div>

        </div>

      )}


      {/* ============================
          POSTS
      ============================ */}

      <div className="max-w-2xl mx-auto mt-8 space-y-6">


        {posts.map((post) => {


          /* Build complete file URL */

          const fileUrl =
            post.image
              ? `http://localhost:5000${post.image}`
              : "";


          return (

            <div
              key={post._id}
              className="bg-white p-5 rounded-xl shadow-md"
            >


              {/* CHECKBOX */}

              {selectionMode && (

                <input
                  type="checkbox"
                  className="mb-3"
                  onChange={(e) =>
                    handleSelect(
                      post._id,
                      e.target.checked
                    )
                  }
                />

              )}


              {/* TITLE */}

              <h3 className="text-lg font-bold mb-2">

                {post.title}

              </h3>


              {/* DESCRIPTION */}

              <p className="mb-3">

                {post.description}

              </p>


              {/* ============================
                  IMAGE
              ============================ */}

              {post.image &&
                post.fileType?.startsWith(
                  "image/"
                ) && (

                  <img
                    src={fileUrl}
                    alt="announcement"
                    onClick={() => {

                      setSelectedImage(
                        fileUrl
                      );

                      setZoom(1);

                    }}
                    onWheel={(e) => {

                      e.preventDefault();

                      if (
                        e.deltaY < 0
                      ) {

                        setZoom(
                          prev =>
                            prev + 0.1
                        );

                      }

                      else {

                        setZoom(
                          prev =>
                            Math.max(
                              1,
                              prev - 0.1
                            )
                        );

                      }

                    }}
                    className="rounded-lg mb-3 w-full max-h-[500px] object-contain cursor-pointer"
                    style={{
                      transform:
                        `scale(${zoom})`,
                      transition:
                        "0.2s"
                    }}
                  />

                )}


              {/* ============================
                  PDF
              ============================ */}

              {post.image &&
                post.fileType ===
                "application/pdf" && (

                  <div className="mb-3">

                    <div className="bg-gray-100 border rounded-lg p-6 text-center">

                      <p className="font-semibold mb-3">

                        📄 PDF File

                      </p>


                      <button
                        onClick={() =>
                          window.open(
                            fileUrl,
                            "_blank"
                          )
                        }
                        className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg"
                      >

                        Open PDF

                      </button>

                    </div>

                  </div>

                )}


              {/* DATE */}

              <p className="text-xs text-gray-500">

                {new Date(
                  post.date
                ).toLocaleString()}

              </p>


            </div>

          );

        })}

      </div>


      {/* ============================
          IMAGE POPUP
      ============================ */}

      {selectedImage && (

        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center z-50"
          onClick={() =>
            setSelectedImage(null)
          }
        >

          <img
            src={selectedImage}
            alt="zoomed"
            onWheel={(e) => {

              e.preventDefault();

              if (
                e.deltaY < 0
              ) {

                setZoom(
                  prev =>
                    prev + 0.1
                );

              }

              else {

                setZoom(
                  prev =>
                    Math.max(
                      1,
                      prev - 0.1
                    )
                );

              }

            }}
            style={{
              transform:
                `scale(${zoom})`,
              transition:
                "0.2s",
              maxHeight:
                "90%",
              maxWidth:
                "90%"
            }}
          />

        </div>

      )}

    </div>

  );

}

export default Universal;