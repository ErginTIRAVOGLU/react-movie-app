import { Client, ID, Query, TablesDB } from "appwrite"
import type { MovieDB, MovieResponse } from "../types/Movie"

const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID
const PROJECT_ID = import.meta.env.VITE_APPWRITE_PROJECT_ID
const COLLECTON_ID = import.meta.env.VITE_APPWRITE_COLLECTION_ID
const ENDPOINT = import.meta.env.VITE_APPWRITE_ENDPOINT


const client = new Client()
    .setEndpoint(ENDPOINT)
    .setProject(PROJECT_ID);

const tablesDB = new TablesDB(client);


export const updateSearchCount = async ({
    searchTerm,
    movie,
}: {
    searchTerm: string;
    movie: MovieResponse;
}) => {
    try {
        const response = await tablesDB.listRows<MovieDB>({
            databaseId: DATABASE_ID,
            tableId: COLLECTON_ID,
            queries: [Query.equal("searchTerm", searchTerm)],
        });

        if (response.total > 0) {
            await tablesDB.updateRow<MovieDB>({
                databaseId: DATABASE_ID,
                tableId: COLLECTON_ID,
                rowId: response.rows[0].$id,
                data: {
                    count: response.rows[0].count + 1,
                },
            });
        } else {
            await tablesDB.createRow<MovieDB>({
                databaseId: DATABASE_ID,
                tableId: COLLECTON_ID,
                rowId: ID.unique(),
                data: {
                    searchTerm: searchTerm,
                    count: 1,
                    movie_id: movie.id,
                    poster_url: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
                },
            });
        }
    } catch (error) {
        console.log(error);
    }
};


export const getTrendingMovies = async () => {
    try {
        const response = await tablesDB.listRows<MovieDB>({
            databaseId: DATABASE_ID,
            tableId: COLLECTON_ID,
            queries: [
                Query.limit(5),
                Query.orderDesc("count"),
            ],
        });
        if (response.total > 0) {
            return response.rows;
        }
        else {
            return [];
        }


    } catch (error) {
        console.log(error);
    }
}