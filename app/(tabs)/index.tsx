import { Loader } from "@/components/Loader";
import Post from "@/components/Post";
import { COLORS } from "@/constants/theme";
import { api } from "@/convex/_generated/api";
import { useQuery } from "convex/react";
import { useState } from "react";
import { FlatList, RefreshControl, Text, View } from "react-native";
import { styles } from "../../styles/feed.styles";

export default function Index() {
  //const {signOut} = useAuth()
  const posts = useQuery(api.posts.getFeedPosts)

  const [refreshing, setRefreshing] = useState(false);

  if(posts === undefined) return <Loader />

  if(posts.length === 0) return <NoPostsFound />

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  };

  return (
    <View style={styles.container}>
      { /* Header */ }
      <View style={styles.header}>
        <Text style={styles.headerTitle}>connect</Text>
        {/*<TouchableOpacity onPress={() => signOut()}>
          <AntDesign name="logout" size={24} color={COLORS.white} />
        </TouchableOpacity>*/}
      </View>
      <FlatList 
        data={posts}
        renderItem={({item}) => <Post post={item} />}
        keyExtractor={(item) => item._id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: 60, paddingTop: 10}}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={COLORS.primary}
          />
        }
      />
    </View>
    
  );
}

const NoPostsFound = () => (
  <View
    style={{
      flex: 1,
      backgroundColor: COLORS.background,
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    <Text style={{ fontSize: 20, color: COLORS.primary }}>No posts yet</Text>
  </View>
);