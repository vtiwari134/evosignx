const UploadProgress = ({ progress }) => {

  return (

    <div className="bg-white dark:bg-[#252B3B] rounded-xl p-6 mb-6 shadow">

      <div className="flex justify-between mb-2">

        <span>

          Uploading...

        </span>

        <span>

          {progress}%

        </span>

      </div>

      <div className="w-full h-3 bg-gray-200 rounded-full">

        <div
          className="
            h-3
            rounded-full
            bg-blue-600
            transition-all
          "
          style={{
            width: `${progress}%`,
          }}
        />

      </div>

    </div>

  );

};

export default UploadProgress;