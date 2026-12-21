import{r as s,j as e}from"./iframe-D-7bNzFQ.js";import{D as y,a as v,b,d as g,e as x}from"./dialog-BlhnbVZO.js";import{B as n}from"./button-CaZ28yUb.js";import{T,a as j,b as S,c as C}from"./tabs-BNScPyDF.js";import{S as D}from"./search-BBhorvtW.js";import{I as O}from"./input-BvVermln.js";import{L as R}from"./list-item-vLK-vC-y.js";import{T as i}from"./text-DzIlQcRs.js";import{E as N}from"./empty-state-illustration-CICoLBUv.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./x-DOz2VtnZ.js";import"./createLucideIcon-DlZ9xp8i.js";import"./DialogRoot-iSN397FS.js";import"./ReactStore-Bk2TYOsI.js";import"./index-Q_wDmxOh.js";import"./index-BTfDaife.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CEISLJPp.js";import"./useIsoLayoutEffect-B-YYriIZ.js";import"./useRenderElement-DZvVul5M.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DC3BF6aX.js";import"./with-selector-BiZI3JDW.js";import"./DialogTrigger-DBWFH0NZ.js";import"./useOpenInteractionType-CvXfC-z3.js";import"./useTimeout-AFqO6kWS.js";import"./useOnMount-CX_fv4g4.js";import"./useAnimationFrame-i1sXnJGl.js";import"./useValueAsRef-C1TJ-IiA.js";import"./FloatingRootStore-CNGz27Ui.js";import"./useOpenChangeComplete-B-hid6yJ.js";import"./useTransitionStatus-DQ4zB358.js";import"./useValueChanged-Du7fnKRv.js";import"./store-hl5H9Bky.js";import"./useButton-CynFp1VN.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-wX45ayG6.js";import"./composite-DrRmP47D.js";import"./inertValue-B00rISMg.js";import"./usePopupHandleStore-eGZD_b0j.js";import"./indicator-Di6VtI1f.js";import"./Button-riEBxgSm.js";import"./loader-circle-DEQQn7Lk.js";import"./tabber-DKhmJ5ik.js";import"./tabs-rail-CtsdfljX.js";import"./icon-DLhRRibV.js";import"./circle-alert-BQnsqIN9.js";import"./triangle-alert-DNijw7M4.js";import"./tooltip--8O6cDeK.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-DLRnNgFH.js";import"./safePolygon-Dlgv2jT5.js";import"./useFocus-Bz8EPw-T.js";import"./FloatingPortalLite-B2JLTiCe.js";import"./usePositioner-BWW0UJjz.js";import"./DirectionContext-DFGte4C7.js";import"./TabsList-DmQGmItB.js";import"./useControlled-Ch_Vi2IA.js";import"./CompositeList-D_IcZqc_.js";import"./useCompositeListItem-DLzv6xEB.js";import"./CompositeRoot-CCbs02Wr.js";import"./isElementDisabled-CwHw_lZC.js";import"./useCompositeItem-Camz-SRa.js";import"./arrow-right-D25rfBI2.js";import"./dot-DqzX5neZ.js";/* empty css                    */import"./Input-C0WlD6gr.js";import"./useSetFieldFocused-CnC3aJjz.js";import"./chevron-right-D_jtB1_J.js";import"./useRender-84WCNqX4.js";const et={title:"Design System Package/Patterns/Global Search"},o={parameters:{docs:{description:{story:"Search uses a 12px minimum side inset and a 10px radius. Use divider='control' on the underline list to match the Global Search field and results frame. Keep the compact row flexible for long translated names."}}},render:function(){const[l,u]=s.useState("Oat"),p=s.useRef(null),[r,m]=s.useState(!1),[c,h]=s.useState(""),d=[{tab:"Recipes",name:"Oat drink",detail:"Breakfast project"},{tab:"Ingredients",name:"Oat flour",detail:"Grains"}];return e.jsxs(y,{children:[e.jsx(v,{render:e.jsx(n,{}),children:c||"Find a recipe"}),e.jsxs(b,{size:"search",closeLabel:"Close search",children:[e.jsx(g,{children:"Find a recipe"}),e.jsx(x,{children:"Search recipes by name."}),e.jsxs(T,{defaultValue:"Recipes",appearance:"underline",children:[e.jsxs("div",{className:"pf-search-story-frame",children:[e.jsxs("div",{className:"pf-search-story-query",children:[e.jsx(D,{"aria-hidden":"true"}),e.jsx(O,{appearance:"global-search",size:"medium",ref:p,"aria-label":"Recipe name",value:l,onChange:t=>u(t.target.value)})]}),e.jsx(j,{"aria-label":"Search in",fullWidth:!0,scrollable:!0,divider:"control",children:d.map(({tab:t})=>e.jsx(S,{value:t,children:t},t))})]}),e.jsx("div",{className:"pf-search-story-filters",children:e.jsx(n,{type:"button",size:"small",emphasis:r?"secondary":"ghost","aria-pressed":r,onClick:()=>m(!r),children:"Favorites only"})}),d.map(({tab:t,name:a,detail:f})=>e.jsx(C,{value:t,flush:!0,children:e.jsx("div",{className:"pf-search-story-results",children:!r&&a.toLowerCase().includes(l.trim().toLowerCase())?e.jsx(R,{density:"compact",wrap:!0,label:e.jsx(i,{render:e.jsx("span",{}),variant:"body-compact",weight:"bold",children:a}),description:e.jsx(i,{render:e.jsx("span",{}),variant:"caption",tone:"muted",weight:"medium",children:f}),onClick:()=>h(a),isActive:c===a}):e.jsxs("div",{className:"pf-search-story-empty",children:[e.jsx(N,{name:"search",size:"compact"}),e.jsxs("div",{role:"status",className:"pf-search-story-empty",children:[e.jsx(i,{children:"No items found."}),e.jsx(i,{variant:"body",tone:"muted",children:r?"Try another search or clear the filters.":"Try another search."})]}),r&&e.jsx(n,{type:"button",size:"small",emphasis:"tertiary",onClick:()=>{m(!1),p.current?.focus()},children:"Clear filters"})]})})},t))]})]})]})}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Search uses a 12px minimum side inset and a 10px radius. Use divider='control' on the underline list to match the Global Search field and results frame. Keep the compact row flexible for long translated names."
      }
    }
  },
  render: function SearchResultsExample() {
    const [query, setQuery] = useState("Oat");
    const inputRef = useRef<HTMLInputElement>(null);
    const [favoritesOnly, setFavoritesOnly] = useState(false);
    const [selected, setSelected] = useState("");
    const groups = [{
      tab: "Recipes",
      name: "Oat drink",
      detail: "Breakfast project"
    }, {
      tab: "Ingredients",
      name: "Oat flour",
      detail: "Grains"
    }];
    return <Dialog>
        <DialogTrigger render={<Button />}>
          {selected || "Find a recipe"}
        </DialogTrigger>
        <DialogContent size="search" closeLabel="Close search">
          <DialogTitle>Find a recipe</DialogTitle>
          <DialogDescription>Search recipes by name.</DialogDescription>
          <Tabs defaultValue="Recipes" appearance="underline">
            <div className="pf-search-story-frame">
              <div className="pf-search-story-query">
                <SearchIcon aria-hidden="true" />
                <Input appearance="global-search" size="medium" ref={inputRef} aria-label="Recipe name" value={query} onChange={event => setQuery(event.target.value)} />
              </div>
              <TabsList aria-label="Search in" fullWidth scrollable divider="control">
                {groups.map(({
                tab
              }) => <TabsTrigger key={tab} value={tab}>
                    {tab}
                  </TabsTrigger>)}
              </TabsList>
            </div>
            <div className="pf-search-story-filters">
              <Button type="button" size="small" emphasis={favoritesOnly ? "secondary" : "ghost"} aria-pressed={favoritesOnly} onClick={() => setFavoritesOnly(!favoritesOnly)}>
                Favorites only
              </Button>
            </div>
            {groups.map(({
            tab,
            name,
            detail
          }) => <TabsContent key={tab} value={tab} flush>
                <div className="pf-search-story-results">
                  {!favoritesOnly && name.toLowerCase().includes(query.trim().toLowerCase()) ? <ListItem density="compact" wrap label={<Text render={<span />} variant="body-compact" weight="bold">
                          {name}
                        </Text>} description={<Text render={<span />} variant="caption" tone="muted" weight="medium">
                          {detail}
                        </Text>} onClick={() => setSelected(name)} isActive={selected === name} /> : <div className="pf-search-story-empty">
                      <EmptyStateIllustration name="search" size="compact" />
                      <div role="status" className="pf-search-story-empty">
                        <Text>No items found.</Text>
                        <Text variant="body" tone="muted">
                          {favoritesOnly ? "Try another search or clear the filters." : "Try another search."}
                        </Text>
                      </div>
                      {favoritesOnly && <Button type="button" size="small" emphasis="tertiary" onClick={() => {
                  setFavoritesOnly(false);
                  inputRef.current?.focus();
                }}>
                          Clear filters
                        </Button>}
                    </div>}
                </div>
              </TabsContent>)}
          </Tabs>
        </DialogContent>
      </Dialog>;
  }
}`,...o.parameters?.docs?.source}}};const tt=["SearchResults"];export{o as SearchResults,tt as __namedExportsOrder,et as default};
