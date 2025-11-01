import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import TaskList from './components/TaskList';


export default function Main(){

    return(
        <SafeAreaView style={{ flex: 1}}>
            <View style={styles.container}>
                <TaskList/>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'stretch',
        backgroundColor: '#5192c4ff',
    }
});

/*
const list = [{task: 'Tehtävän teksti', status: 'done'}]
*/
