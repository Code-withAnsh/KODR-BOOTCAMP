import java.util.Arrays;

public class reverse{
    public static void main(String[] args) {
        int arr[] = {10,20,30,40,50};
        int temp[] = new int[arr.length];
        int i = arr.length-1;
        for(int j=0;j<temp.length;j++){
            temp[j] = arr[i];
            i--;

        }
        System.out.println(Arrays.toString(temp));
    }
}