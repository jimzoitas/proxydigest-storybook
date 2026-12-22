import{r as s,j as e}from"./iframe-jmFQHutx.js";import{D as y,a as v,b,d as g,e as x}from"./dialog-biI5WYjp.js";import{B as n}from"./button-Dp_KxiPJ.js";import{T,a as j,b as S,c as C}from"./tabs-gJi2RjQ8.js";import{S as D}from"./search-oy1VlOJ3.js";import{I as O}from"./input-7aCY61rO.js";import{L as R}from"./list-item-Cn_IkHCL.js";import{T as i}from"./text-BgozeljB.js";import{E as N}from"./empty-state-illustration-BNnvUDVN.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./x-CYwVcXBG.js";import"./createLucideIcon-BLXKHNAn.js";import"./DialogRoot-BZf7Zh4j.js";import"./ReactStore-aMHUcP0b.js";import"./index-UvRuwxXL.js";import"./index-0BKDRGN-.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-C4xdeIMg.js";import"./useIsoLayoutEffect-DxMMwgsQ.js";import"./useRenderElement-CODTPGFq.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CNq6Nyv2.js";import"./with-selector-CV_3rQAX.js";import"./DialogTrigger-C9_VCHJd.js";import"./useOpenInteractionType-D9L-CpfJ.js";import"./useTimeout-uj98EjGm.js";import"./useOnMount-BVhOm4G9.js";import"./useAnimationFrame-B0kBdADZ.js";import"./useValueAsRef-_g8ywxdU.js";import"./FloatingRootStore-2MDOTQOu.js";import"./useOpenChangeComplete-anrUjw-F.js";import"./useTransitionStatus-D-d_mqDE.js";import"./useValueChanged-MlLv9_v_.js";import"./store-f1GVzL2E.js";import"./useButton-CKbX4LAa.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-UPVEREkw.js";import"./composite-DrRmP47D.js";import"./inertValue-D13Impme.js";import"./usePopupHandleStore-fCalczXA.js";import"./indicator-DIg-SdDw.js";import"./Button-xtY320Sr.js";import"./loader-circle-BQmadGm3.js";import"./tabber-DLShAeA_.js";import"./tabs-rail-C92KeaRa.js";import"./icon-CDhVCtWL.js";import"./circle-alert-CeZJu115.js";import"./triangle-alert-CGVH8l8y.js";import"./tooltip-B_1IlWoG.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-CHsisWLV.js";import"./safePolygon-C5KIVaV9.js";import"./useFocus-P14a6kOn.js";import"./FloatingPortalLite-CnNppex3.js";import"./usePositioner-BFYZgE4-.js";import"./DirectionContext-e1VoS9gl.js";import"./TabsList-DZ5wk6DT.js";import"./useControlled-BkHtcEU_.js";import"./CompositeList-DDOLSJx2.js";import"./useCompositeListItem-BnOp8J4K.js";import"./CompositeRoot-ByRWbQw0.js";import"./isElementDisabled-CwHw_lZC.js";import"./useCompositeItem-D-CXo9sO.js";import"./arrow-right-BT2qbtRS.js";import"./dot-CkTS_DaI.js";/* empty css                    */import"./Input-UtKbvT1E.js";import"./useSetFieldFocused-DXkXt9z3.js";import"./chevron-right-Ct-iKXu5.js";import"./useRender-D0-s_E1H.js";const et={title:"Design System Package/Patterns/Global Search"},o={parameters:{docs:{description:{story:"Search uses a 12px minimum side inset and a 10px radius. Use divider='control' on the underline list to match the Global Search field and results frame. Keep the compact row flexible for long translated names."}}},render:function(){const[l,u]=s.useState("Oat"),p=s.useRef(null),[r,m]=s.useState(!1),[c,h]=s.useState(""),d=[{tab:"Recipes",name:"Oat drink",detail:"Breakfast project"},{tab:"Ingredients",name:"Oat flour",detail:"Grains"}];return e.jsxs(y,{children:[e.jsx(v,{render:e.jsx(n,{}),children:c||"Find a recipe"}),e.jsxs(b,{size:"search",closeLabel:"Close search",children:[e.jsx(g,{children:"Find a recipe"}),e.jsx(x,{children:"Search recipes by name."}),e.jsxs(T,{defaultValue:"Recipes",appearance:"underline",children:[e.jsxs("div",{className:"pf-search-story-frame",children:[e.jsxs("div",{className:"pf-search-story-query",children:[e.jsx(D,{"aria-hidden":"true"}),e.jsx(O,{appearance:"global-search",size:"medium",ref:p,"aria-label":"Recipe name",value:l,onChange:t=>u(t.target.value)})]}),e.jsx(j,{"aria-label":"Search in",fullWidth:!0,scrollable:!0,divider:"control",children:d.map(({tab:t})=>e.jsx(S,{value:t,children:t},t))})]}),e.jsx("div",{className:"pf-search-story-filters",children:e.jsx(n,{type:"button",size:"small",emphasis:r?"secondary":"ghost","aria-pressed":r,onClick:()=>m(!r),children:"Favorites only"})}),d.map(({tab:t,name:a,detail:f})=>e.jsx(C,{value:t,flush:!0,children:e.jsx("div",{className:"pf-search-story-results",children:!r&&a.toLowerCase().includes(l.trim().toLowerCase())?e.jsx(R,{density:"compact",wrap:!0,label:e.jsx(i,{render:e.jsx("span",{}),variant:"body-compact",weight:"bold",children:a}),description:e.jsx(i,{render:e.jsx("span",{}),variant:"caption",tone:"muted",weight:"medium",children:f}),onClick:()=>h(a),isActive:c===a}):e.jsxs("div",{className:"pf-search-story-empty",children:[e.jsx(N,{name:"search",size:"compact"}),e.jsxs("div",{role:"status",className:"pf-search-story-empty",children:[e.jsx(i,{children:"No items found."}),e.jsx(i,{variant:"body",tone:"muted",children:r?"Try another search or clear the filters.":"Try another search."})]}),r&&e.jsx(n,{type:"button",size:"small",emphasis:"tertiary",onClick:()=>{m(!1),p.current?.focus()},children:"Clear filters"})]})})},t))]})]})]})}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
