import { ListCheck } from "lucide-react";
import List from "../form/List";
import Text from "../form/Text";
import { useState } from "react";
import Input from "../form/Input";

const ProfileSection = () => {
  const [data, setData] = useState({});

  return (
    <div>
      <div>
        <Input
          value={"dwd"}
          onChange={(e) =>
            setData((prev) => ({ ...prev, name: e.target.value }))
          }
        />
        <List
          content={[
            { text: "988765677", icon: ListCheck },
            { text: "liju@gmail.com" },
            { text: "linkedin.com" },
          ]}
          align="sentence"
          style="square"
        />
      </div>
    </div>
  );
};

export default ProfileSection;
