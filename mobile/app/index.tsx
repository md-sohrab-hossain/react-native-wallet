import { View, Text, ScrollView, TouchableOpacity, Image } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import { useThemedStyles } from "@/hooks/useThemedStyles";

const Home = () => {
  const t = useThemedStyles();

  return (
    <SafeAreaView className={t`flex-1 bg-coffee-bg`}>
      <ScrollView className="flex-1">
        <View className="p-5 pb-0">
          {/* Header */}
          <View className="flex-row justify-between items-center mb-5 py-3">
            <View className="flex-1 flex-row items-center">
              <Image
                source={require("../assets/images/logo.png")}
                className="w-[75px] h-[75px]"
              />
              <View className="flex-1">
                <Text className={t`text-sm text-coffee-textLight mb-0.5`}>
                  Welcome back
                </Text>
                <Text className={t`text-base font-semibold text-coffee-text`}>
                  John Doe
                </Text>
              </View>
            </View>
            <View className="flex-row items-center gap-3">
              <ThemeSwitcher />
              <TouchableOpacity
                className={t`bg-coffee-primary px-4 py-2.5 rounded-3xl flex-row items-center shadow-sm`}
              >
                <Text className="text-white font-semibold ml-1">Add</Text>
              </TouchableOpacity>
              <TouchableOpacity
                className={t`p-2.5 rounded-full bg-coffee-card shadow-sm`}
              >
                <Text>👤</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Balance Card */}
          <View className={t`bg-coffee-card rounded-2xl p-5 mb-5 shadow-sm`}>
            <Text className={t`text-base text-coffee-textLight mb-2`}>
              Total Balance
            </Text>
            <Text className={t`text-3xl font-bold text-coffee-text mb-5`}>
              $12,345.67
            </Text>
            <View className="flex-row justify-between">
              <View
                className={t`flex-1 items-center border-r border-coffee-border`}
              >
                <Text className={t`text-sm text-coffee-textLight mb-1`}>
                  Income
                </Text>
                <Text className={t`text-lg font-semibold text-coffee-income`}>
                  $8,456.00
                </Text>
              </View>
              <View className="flex-1 items-center">
                <Text className={t`text-sm text-coffee-textLight mb-1`}>
                  Expenses
                </Text>
                <Text className={t`text-lg font-semibold text-coffee-expense`}>
                  $2,345.50
                </Text>
              </View>
            </View>
          </View>

          {/* Recent Transactions */}
          <Text className={t`text-lg font-semibold text-coffee-text mb-4`}>
            Recent Transactions
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Home;
