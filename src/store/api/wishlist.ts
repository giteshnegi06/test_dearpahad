import { api, data } from "./api";

const slugs = (answer: { data: { slug: string }[] }) =>
  answer.data.map(({ slug }) => slug);

export const wishlistApi = api.injectEndpoints({
  endpoints: (build) => ({
    /** Slugs, newest first. */
    getWishlist: build.query<string[], void>({
      query: () => "/wishlist",
      transformResponse: slugs,
      providesTags: ["Wishlist"],
    }),
    setWish: build.mutation<string[], { slug: string; saved: boolean }>({
      query: ({ slug, saved }) => ({
        url: `/wishlist/${encodeURIComponent(slug)}`,
        method: saved ? "PUT" : "DELETE",
      }),
      transformResponse: slugs,
      // The heart changes at once, and back again if the API refuses.
      async onQueryStarted({ slug, saved }, { dispatch, queryFulfilled }) {
        const patch = dispatch(
          wishlistApi.util.updateQueryData("getWishlist", undefined, (list) => {
            const others = list.filter((other) => other !== slug);
            return saved ? [slug, ...others] : others;
          }),
        );
        await queryFulfilled.catch(patch.undo);
      },
    }),
    /** One message as soon as a sold out pack can be bought again. */
    tellWhenBack: build.mutation<
      { message: string },
      { slug: string; size: string }
    >({
      query: (body) => ({ url: "/stock-alerts", method: "PUT", body }),
      transformResponse: data<{ message: string }>,
    }),
  }),
});

export const {
  useGetWishlistQuery,
  useSetWishMutation,
  useTellWhenBackMutation,
} = wishlistApi;
