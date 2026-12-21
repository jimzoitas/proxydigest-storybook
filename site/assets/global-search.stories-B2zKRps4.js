import{r as s,j as e}from"./iframe-DZlfZxgh.js";import{D as y,a as v,b,d as g,e as x}from"./dialog-CiAcAw-m.js";import{B as n}from"./button-DwgGyBUa.js";import{T,a as j,b as S,c as C}from"./tabs-CfM-vupF.js";import{S as D}from"./search-B9cHX9tr.js";import{I as O}from"./input-fzI3xqP0.js";import{L as R}from"./list-item-BbGr3VJb.js";import{T as i}from"./text-a0GiLEpS.js";import{E as N}from"./empty-state-illustration-BwFVKc-5.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./x-CYbIiRbu.js";import"./createLucideIcon-DvlpatdI.js";import"./DialogRoot-BTdenJIv.js";import"./ReactStore-CXBogrOo.js";import"./index-rqOjVtDJ.js";import"./index-BWr3JY0l.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-QSjOkyVD.js";import"./useIsoLayoutEffect--hULFuDm.js";import"./useRenderElement-BatM94ws.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BIQakX7N.js";import"./with-selector-f2NV4ki9.js";import"./DialogTrigger-BKoEhie7.js";import"./useOpenInteractionType-B4zKsadQ.js";import"./useTimeout-BZrRLMR1.js";import"./useOnMount-1wlILWuH.js";import"./useAnimationFrame-DWW5D_6g.js";import"./useValueAsRef-D5ESP1Wr.js";import"./FloatingRootStore-l7P0TtTF.js";import"./useOpenChangeComplete-DDzNAQ3G.js";import"./useTransitionStatus-CAl2Hdxo.js";import"./useValueChanged-CSyC_kyA.js";import"./store-CLV0Y5XP.js";import"./useButton-0adXIdgO.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CWs3DqZB.js";import"./composite-DrRmP47D.js";import"./inertValue-Bj0tOMAW.js";import"./usePopupHandleStore-CBnUUYIH.js";import"./indicator-BXfP81QG.js";import"./Button-_KlEvkjk.js";import"./loader-circle-Dooa_KMi.js";import"./tabber-D9oS4BvM.js";import"./tabs-rail-Ded2aLgM.js";import"./icon-Cy05rhX-.js";import"./circle-alert-Dn2_1B80.js";import"./triangle-alert-pQT4ndfR.js";import"./tooltip-DKq6Z9T2.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-BZzOQAt-.js";import"./safePolygon-CgSLW6QN.js";import"./useFocus-B3Lu5daF.js";import"./FloatingPortalLite-Dt1FY6Jm.js";import"./usePositioner-zYdhqnYo.js";import"./DirectionContext-DfkWVFdp.js";import"./TabsList-DSaZOvEQ.js";import"./useControlled-Cq1p8-0-.js";import"./CompositeList-BvYTl8dj.js";import"./useCompositeListItem-PwCXdWTg.js";import"./CompositeRoot-CEIeoKIX.js";import"./isElementDisabled-CwHw_lZC.js";import"./useCompositeItem-NKWU8bQx.js";import"./arrow-right-D0BgEMQG.js";import"./dot-lasIYjSX.js";/* empty css                    */import"./Input-DMhLd5IK.js";import"./useSetFieldFocused-BEyKBp-s.js";import"./chevron-right-CsPGE5vY.js";import"./useRender-BCDGkYrN.js";const et={title:"Design System Package/Patterns/Global Search"},o={parameters:{docs:{description:{story:"Search uses a 12px minimum side inset and a 10px radius. Use divider='control' on the underline list to match the Global Search field and results frame. Keep the compact row flexible for long translated names."}}},render:function(){const[l,u]=s.useState("Oat"),p=s.useRef(null),[r,m]=s.useState(!1),[c,h]=s.useState(""),d=[{tab:"Recipes",name:"Oat drink",detail:"Breakfast project"},{tab:"Ingredients",name:"Oat flour",detail:"Grains"}];return e.jsxs(y,{children:[e.jsx(v,{render:e.jsx(n,{}),children:c||"Find a recipe"}),e.jsxs(b,{size:"search",closeLabel:"Close search",children:[e.jsx(g,{children:"Find a recipe"}),e.jsx(x,{children:"Search recipes by name."}),e.jsxs(T,{defaultValue:"Recipes",appearance:"underline",children:[e.jsxs("div",{className:"pf-search-story-frame",children:[e.jsxs("div",{className:"pf-search-story-query",children:[e.jsx(D,{"aria-hidden":"true"}),e.jsx(O,{appearance:"global-search",size:"medium",ref:p,"aria-label":"Recipe name",value:l,onChange:t=>u(t.target.value)})]}),e.jsx(j,{"aria-label":"Search in",fullWidth:!0,scrollable:!0,divider:"control",children:d.map(({tab:t})=>e.jsx(S,{value:t,children:t},t))})]}),e.jsx("div",{className:"pf-search-story-filters",children:e.jsx(n,{type:"button",size:"small",emphasis:r?"secondary":"ghost","aria-pressed":r,onClick:()=>m(!r),children:"Favorites only"})}),d.map(({tab:t,name:a,detail:f})=>e.jsx(C,{value:t,flush:!0,children:e.jsx("div",{className:"pf-search-story-results",children:!r&&a.toLowerCase().includes(l.trim().toLowerCase())?e.jsx(R,{density:"compact",wrap:!0,label:e.jsx(i,{render:e.jsx("span",{}),variant:"body-compact",weight:"bold",children:a}),description:e.jsx(i,{render:e.jsx("span",{}),variant:"caption",tone:"muted",weight:"medium",children:f}),onClick:()=>h(a),isActive:c===a}):e.jsxs("div",{className:"pf-search-story-empty",children:[e.jsx(N,{name:"search",size:"compact"}),e.jsxs("div",{role:"status",className:"pf-search-story-empty",children:[e.jsx(i,{children:"No items found."}),e.jsx(i,{variant:"body",tone:"muted",children:r?"Try another search or clear the filters.":"Try another search."})]}),r&&e.jsx(n,{type:"button",size:"small",emphasis:"tertiary",onClick:()=>{m(!1),p.current?.focus()},children:"Clear filters"})]})})},t))]})]})]})}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
