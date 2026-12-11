/*
Winter is coming! During the contest, your first job is to design a standard heater with a fixed warm radius to warm all the houses.

Every house can be warmed, as long as the house is within the heater's warm radius range. 

Given the positions of houses and heaters on a horizontal line, return the minimum radius standard of heaters so that those heaters could cover all houses.

Notice that all the heaters follow your radius standard, and the warm radius will be the same.

 

Example 1:

Input:const houses: number[] = [1, 2, 3];
const heaters: number[] = [2];
Output: 1
Explanation: The only heater was placed in the position 2, and if we use the radius 1 standard, then all the houses can be warmed.

Example 2:

Input:const houses: number[] = [1, 2, 3, 4];
const heaters: number[] = [1, 4];
Output: 1
Explanation: The two heaters were placed at positions 1 and 4. We need to use a radius 1 standard, then all the houses can be warmed.

Example 3:

Input:const houses: number[] = [1, 5];
const heaters: number[] = [2];
Output: 3

 

Constraints:

    1 <= houses.length, heaters.length <= 3 * 104
    1 <= houses[i], heaters[i] <= 109

*/

const findRadius = (houses: number[], heaters: number[]) => {
    /*
    Ok, let's write some info.
    Every house can be heated by any heater. We can calculate the distance from every heater to every heater
    It would look like
    hs1: {
        ht1: 2,
        ht2: 3,
        ht3: 5,
        ht4: 7
    }

    hs2: {
        ht1: 12,
        ht2: 7,
        ht3: 4,
        ht4: 3
    }

    It looks like in this particular case:
     hs1 can be heated by ht1 because it is the closest. The distance in this case is 2
     hs2 can be heater ht4 because it is the closest. The distance in this case is 3

     So, as the maximum distance between houses is 3, we select 3. Because if we select 2
     then the house hs2 can't be heated.

     So the brute force approach is the following:
     1) For every house calculate the distance to every heater and select the minimum one.
     2) Out of this distances (minimum for every house) select the maximum.

     For example
     hs1 distances are: 5, 7, 16 - minimum 5
     hs3: distances are: 3, 2, 6 - minimum 2
     hs3: distances are 11, 2, 4 - minimum 2

     Out of 5, 2, 2 select the maximum - 5

     The answer: 5

     ok, it means n2 calculation. But how can we do it faster?

     It looks like the arrays are sorted. So we can use it somehow

     Let's start the first house and the first heater. 
    The heater can be closer to the first house if ht[i] < hs[0]
    The heater can be somewhere in the middle when ht[i] > hs[0] and ht[i] < hs[max]
    The heater can be closer to the last house if ht[i] > hs[max]

    In this case, for every heater we should compare it with only 2 houses.

    E. g.:

    Example 1:

    hs [5, 7, 10]
    ht [2]

    In this case heater is closer to the 1st house. It means it should heat the furthest house as well
    In this case the minimum required distance for this heater is 10 - 2 = 8
    As you see when heater has radius of 8 it can easily heat all the houses from its position

    Example 2:
    hs [5, 7, 10]
    ht [6]

    Hear the heater is situated in the center of the city. The required distance is the maximum between hs[0] and hs[max]
    In this case it is 
    5 - 6 = 1
    10 - 6 = 4
    So we select 4

    With 4 radius this heater can heat all the city from its position

    Example 3:
    hs [5, 7, 10]
    ht [15]

    In this case the heater is situated outside of the city and closer to it's right border. So to heat all the city we need the
    radius of  15-5 = 10
    With this radius it can reach even the left part of the city

    But, what if we have several heaters?

    Example 4:
    All heaters are outside the city closer to the left border
    hs [5, 7, 10]
    ht [1, 2]

    In this case we should again calculate the distance from 2 corner houses to every heater

    5 - 1 = 4
    10 - 1 = 9
    For this heater we need 9

    5 - 2 = 3
    10 - 2 = 8
    For this heater we need 8

    Hear we clearly see the the whole city will be heated by one heater in position 2, because it is just closer. The 8 radius will be enough 
    heat all the city

    Example 4:
    hs [5, 7, 10]
    ht [4, 9]
    Here one heater is installed closer to the left border, outside the city, and the second heater is installed inside the city border
    closer to the right border

    5-4 = 1
    10-4 = 6

    5-9 = 4
    10-9 =1

    Clearly the left side will be heated using the left heater and right side will be heated using the right heater. For both 1 radius will be 
    enough
    But... what to do with the middle houses? They can not be heated with both heaters with radius only 1 m. It means we should somehow consider
    middle houses.

    Ok, let's check the middle house distance to both heaters
    7-4=3
    7-9=2

    So it selects the second heater with distance 2

    How can we calculate the middle houses distances to heaters when there are several heaters?


    What if we merge these arrays

    hs [5, 7, 10]
    ht [4, 9]

    Start with heater 4, next house 5, distance1
    next house 7, distance 3
    next heater 9, distance from 7 is 2
    then house 3, distance 1

    In general it look like some kind of intersection
    I think we can somehow find this intersection using only border houses coordinates

    No it's clearly somehow connected to array merging and going with 2 pointers
    we should hold the pointer on the closest heater to the current home
    We should compare the house only to the heaters it is situated between in two direction infinitely

    2    5     7    10
       4          9  

     House 2 looks only to the heater 4
     House 5 and 7 looks both on the heaters 4 and 9
     House 10 looks only on the heater 9


     So let's try write some first iteration of algorithm

     We take the first house and check which heater it belongs to. We check which interval it belong to

     it can be like this
       4
          6     10

    Or it can be
        7
      6     10

    If it is the first case - then we can check the distance only to the 6 heater
    If it is the second case - then we should check the distance to 2 heaters (6 and 10)

    Ok, now let's create an example and try to go along it

    4        7    9               17
         6               12


    We start from the hs4 and ht6
    The first house 4 always has the connection to the first heater regardless where it stays

    so the first radius is r = 4-6=2

    Next we take the house 7, because it will always has connection to the first heater
    regardless where it is situated

    r=7-6=1

    The house 7 have connection to the second heater as well
    r=7-12=5

    But it will use only the heater 6 because it is closer

    so for house 4 we have radius 2
    for house 7 we have radius 1

    Let's go further - house 9
    r1 = 9-6=3
    r2 = 9-12=3
    select 3

    house 17
    r1=17-12=5
    r2 - undefined

    Now let's get all radiuses and select the maximum
    2 1 3 5
    select 5     
    */

    let r = 0;
    let ht1 = 0;
    let ht2 = 0;
    for (let i = 0; i < houses.length; i++) {
        console.log("new house[i] = " + houses[i]);
        if (ht1 === 0 && ht2 === 0) {
            console.log("first check");
            // first check

            if (houses[i] <= heaters[ht1]) {
                console.log("this house is on the left of the 1st heater");
                // if house is on the left of the first heater
                const r1 = Math.abs(houses[i] - heaters[ht1]);
                if (r1 > r) {
                    r = r1;
                }
            } else {
                // if house is on the right side of the first heater, then
                // we should consider the second heater as well
                // this is the first steps in heater so the second heater is not
                // selected yet. let's select the second heater
                console.log("new heater");
                if (ht2 < heaters.length - 1) {
                    ht2++;
                }
                console.log("heater 2 - " + heaters[ht2]);
                if (heaters[ht2] && houses[i] >= heaters[ht1] && houses[i] < heaters[ht2]) {
                    console.log("this house is between heaters - start");
                    // we have 2 heaters for this house - check them
                    const r1 = Math.abs(houses[i] - heaters[ht1]);
                    const r2 = Math.abs(houses[i] - heaters[ht2]);
                    const connectedR = Math.min(r1, r2);
                    if (connectedR > r) {
                        r = connectedR;
                    }
                } else {
                    // we don't have the second heater - check only the first one
                    console.log("no second heater - start");
                    const r1 = Math.abs(houses[i] - heaters[ht1]);
                    if (r1 > r) {
                        r = r1;
                    }
                }
            }
        }
        // it's not the first step and the house is between the heaters
        else if (houses[i] >= heaters[ht1] && houses[i] < heaters[ht2]) {
            console.log("this house is between heaters 2");
            const r1 = Math.abs(houses[i] - heaters[ht1]);
            const r2 = Math.abs(houses[i] - heaters[ht2]);
            const connectedR = Math.min(r1, r2);
            if (connectedR > r) {
                r = connectedR;
            }
        } else {
            // if house went out of border - select a next heaters interval
            console.log("house went out of border");
            if (ht1 < heaters.length - 1) {
                ht1++;
            }
            if (ht2 < heaters.length - 1) {
                ht2++;
            }

            console.log("new heaters");
            console.log("heater 1 - " + heaters[ht1]);
            console.log("heater 2 - " + heaters[ht2]);

            if (heaters[ht2] && houses[i] >= heaters[ht1] && houses[i] < heaters[ht2]) {
                console.log("this house is between heaters 3");
                // we have 2 heaters for this house - check them
                const r1 = Math.abs(houses[i] - heaters[ht1]);
                const r2 = Math.abs(houses[i] - heaters[ht2]);
                const connectedR = Math.min(r1, r2);
                if (connectedR > r) {
                    r = connectedR;
                }
            } else {
                // we don't have the second heater - check only the first one
                console.log("no second heater - 2");
                const r1 = Math.abs(houses[i] - heaters[ht1]);
                if (r1 > r) {
                    r = r1;
                }
            }
        }
    }

    return r;
};

// console.log(findRadius([4, 7, 9, 17], [6, 12]));
// console.log(findRadius([1, 2, 3], [2]));
// console.log(findRadius([1, 2, 3, 4], [1, 4]));
// console.log(findRadius([1, 5], [2]));

console.log(findRadius([1, 1, 1, 1, 1, 1, 999, 999, 999, 999, 999], [499, 500, 501]));

/*
I think we need another algorithm:
we select a house and then start to find the closest heater to this house
the we select the next house and select the closest heater to this house

*/
