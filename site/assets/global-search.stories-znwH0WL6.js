import{r as s,j as e}from"./iframe-Dxr7CVIE.js";import{D as y,a as v,b,d as g,e as x}from"./dialog-CkD_m9PM.js";import{B as n}from"./button-C_Z56_9y.js";import{T,a as j,b as S,c as C}from"./tabs-E9T9-_Tf.js";import{S as D}from"./search-q6WorKjD.js";import{I as O}from"./input-CJTVddNO.js";import{L as R}from"./list-item-DH29bcqQ.js";import{T as i}from"./text-DaIHlmSn.js";import{E as N}from"./empty-state-illustration-Dr0hZk1E.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./x-B_zFRhBK.js";import"./createLucideIcon-Cwx1vhk1.js";import"./DialogRoot-DjZcAIqh.js";import"./ReactStore-Cx8VfdJV.js";import"./index-BOLwkZTI.js";import"./index-CJ9iHKvi.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BFoQs12W.js";import"./useIsoLayoutEffect-CUi-MD0V.js";import"./useRenderElement-DvoHItal.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BLlTy3cE.js";import"./with-selector-DjFx6Pp6.js";import"./DialogTrigger-DAX-kfJz.js";import"./useOpenInteractionType-CB5VPUx-.js";import"./useTimeout-C7URB-Lg.js";import"./useOnMount-jO5yLTcY.js";import"./useAnimationFrame-BVHBBlDP.js";import"./useValueAsRef-ogD5FjGB.js";import"./FloatingRootStore-Zf4nKGeW.js";import"./useOpenChangeComplete-BozKz8Hs.js";import"./useTransitionStatus-3ZiMSfgv.js";import"./useValueChanged-CY08bFCS.js";import"./store-CaqJTLtn.js";import"./useButton-L8v5M9ol.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DYi_bsYB.js";import"./composite-DrRmP47D.js";import"./inertValue-B1XldobL.js";import"./usePopupHandleStore-B6sxngwG.js";import"./indicator-C6ppfOV4.js";import"./Button-DiufFq6A.js";import"./loader-circle-DKeoubP4.js";import"./tabber-1VG8BVyt.js";import"./tabs-rail-DEDsRS0b.js";import"./icon-DlLqIqpY.js";import"./circle-alert-CDwQlV-W.js";import"./triangle-alert-D6220_1s.js";import"./tooltip-D6x8lnQQ.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-DtAKS2dE.js";import"./safePolygon-BkmjwbUA.js";import"./useFocus-CW56JPPF.js";import"./FloatingPortalLite-NuidKsAp.js";import"./usePositioner-Ck2op_yL.js";import"./DirectionContext-hiIylarO.js";import"./TabsList-B8KpCw3U.js";import"./useControlled-DHT2m9Qa.js";import"./CompositeList-COE-lpMG.js";import"./useCompositeListItem-DTKjuBRj.js";import"./CompositeRoot-IQ4jcMtB.js";import"./isElementDisabled-CwHw_lZC.js";import"./useCompositeItem-DnSQXZVp.js";import"./arrow-right-BZnUQ5f-.js";import"./dot-Dyi2Ms5r.js";/* empty css                    */import"./Input-BbRvk2Eg.js";import"./useSetFieldFocused-DuejbcXQ.js";import"./chevron-right-DuzwYmJb.js";import"./useRender-DF-cvTnJ.js";const et={title:"Design System Package/Patterns/Global Search"},o={parameters:{docs:{description:{story:"Search uses a 12px minimum side inset and a 10px radius. Use divider='control' on the underline list to match the Global Search field and results frame. Keep the compact row flexible for long translated names."}}},render:function(){const[l,u]=s.useState("Oat"),p=s.useRef(null),[r,m]=s.useState(!1),[c,h]=s.useState(""),d=[{tab:"Recipes",name:"Oat drink",detail:"Breakfast project"},{tab:"Ingredients",name:"Oat flour",detail:"Grains"}];return e.jsxs(y,{children:[e.jsx(v,{render:e.jsx(n,{}),children:c||"Find a recipe"}),e.jsxs(b,{size:"search",closeLabel:"Close search",children:[e.jsx(g,{children:"Find a recipe"}),e.jsx(x,{children:"Search recipes by name."}),e.jsxs(T,{defaultValue:"Recipes",appearance:"underline",children:[e.jsxs("div",{className:"pf-search-story-frame",children:[e.jsxs("div",{className:"pf-search-story-query",children:[e.jsx(D,{"aria-hidden":"true"}),e.jsx(O,{appearance:"global-search",size:"medium",ref:p,"aria-label":"Recipe name",value:l,onChange:t=>u(t.target.value)})]}),e.jsx(j,{"aria-label":"Search in",fullWidth:!0,scrollable:!0,divider:"control",children:d.map(({tab:t})=>e.jsx(S,{value:t,children:t},t))})]}),e.jsx("div",{className:"pf-search-story-filters",children:e.jsx(n,{type:"button",size:"small",emphasis:r?"secondary":"ghost","aria-pressed":r,onClick:()=>m(!r),children:"Favorites only"})}),d.map(({tab:t,name:a,detail:f})=>e.jsx(C,{value:t,flush:!0,children:e.jsx("div",{className:"pf-search-story-results",children:!r&&a.toLowerCase().includes(l.trim().toLowerCase())?e.jsx(R,{density:"compact",wrap:!0,label:e.jsx(i,{render:e.jsx("span",{}),variant:"body-compact",weight:"bold",children:a}),description:e.jsx(i,{render:e.jsx("span",{}),variant:"caption",tone:"muted",weight:"medium",children:f}),onClick:()=>h(a),isActive:c===a}):e.jsxs("div",{className:"pf-search-story-empty",children:[e.jsx(N,{name:"search",size:"compact"}),e.jsxs("div",{role:"status",className:"pf-search-story-empty",children:[e.jsx(i,{children:"No items found."}),e.jsx(i,{variant:"body",tone:"muted",children:r?"Try another search or clear the filters.":"Try another search."})]}),r&&e.jsx(n,{type:"button",size:"small",emphasis:"tertiary",onClick:()=>{m(!1),p.current?.focus()},children:"Clear filters"})]})})},t))]})]})]})}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
