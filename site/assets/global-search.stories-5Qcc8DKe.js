import{r as s,j as e}from"./iframe-C9kyDLak.js";import{D as y,a as v,b,d as g,e as x}from"./dialog-L8gF4YkJ.js";import{B as n}from"./button-Dlpos9oy.js";import{T,a as j,b as S,c as C}from"./tabs-CXRvYpQp.js";import{S as D}from"./search-DtJEgoG1.js";import{I as O}from"./input-CDHP1pL_.js";import{L as R}from"./list-item-CicEVzFM.js";import{T as i}from"./text-CfSya9Ly.js";import{E as N}from"./empty-state-illustration-CY2mbeiJ.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./x-BliQdbMT.js";import"./createLucideIcon-BILgxSsM.js";import"./DialogRoot-Bw3v8L6V.js";import"./ReactStore-CelJSSQw.js";import"./index-DocPYfrI.js";import"./index-BJjGHOi-.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-wLgSaeYG.js";import"./useIsoLayoutEffect-BRJ0hqLr.js";import"./useRenderElement-BV_AmwIZ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-IuvzVBar.js";import"./with-selector--gA9x6SI.js";import"./DialogTrigger-HESIleOa.js";import"./useOpenInteractionType-1l4PYFNY.js";import"./useTimeout-UlYdhenw.js";import"./useOnMount-C6c1ulyM.js";import"./useAnimationFrame-F7KqrRKg.js";import"./useValueAsRef-Boe7ZaRZ.js";import"./FloatingRootStore-Dpaq3YOZ.js";import"./useOpenChangeComplete-BQMJpK2g.js";import"./useTransitionStatus-cpNJ4szW.js";import"./useValueChanged-SpsJ_4E-.js";import"./store-B0yV-_UQ.js";import"./useButton-CxKxErws.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-8DMnT8Xl.js";import"./composite-DrRmP47D.js";import"./inertValue-DU7XpTPs.js";import"./usePopupHandleStore-BGYINiFi.js";import"./loader-circle-ujIf63bL.js";import"./sparkle-BjUHW4nq.js";import"./plus-C1qyVaJp.js";import"./sparkles-Dx3Cp8Lm.js";import"./indicator-CPKlgGHk.js";import"./Button-Cm3vApSL.js";import"./tabber-DClHpGkD.js";import"./tabs-rail-BDnuw_RS.js";import"./icon-CedqC5X4.js";import"./circle-alert-CAVeuFjm.js";import"./triangle-alert-D2kcdd8g.js";import"./tooltip-Cott1CeS.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-BLACu6P5.js";import"./safePolygon-BM8XI0bK.js";import"./useFocus-5Jw0WjqY.js";import"./FloatingPortalLite-BYNWCx72.js";import"./usePositioner-DjPWyEAe.js";import"./DirectionContext-DpBnrGfh.js";import"./TabsList-DY9976Rb.js";import"./useControlled-Cz2-l14n.js";import"./CompositeList-BHTb_unV.js";import"./useCompositeListItem-D9fwf8H6.js";import"./CompositeRoot-D-7ARkM-.js";import"./isElementDisabled-CwHw_lZC.js";import"./useCompositeItem-CgaYpUeu.js";import"./arrow-right-OiK4R7OX.js";import"./dot-wpXeX-pV.js";/* empty css                    */import"./Input-RqC7Veft.js";import"./useSetFieldFocused-Cstv9Z8j.js";import"./chevron-right-Df1xjLRg.js";import"./useRender-CmXNS3QQ.js";const at={title:"Design System Package/Patterns/Global Search"},o={parameters:{docs:{description:{story:"Search uses a 12px minimum side inset and a 10px radius. Use divider='control' on the underline list to match the Global Search field and results frame. Keep the compact row flexible for long translated names."}}},render:function(){const[l,u]=s.useState("Oat"),p=s.useRef(null),[r,m]=s.useState(!1),[c,h]=s.useState(""),d=[{tab:"Recipes",name:"Oat drink",detail:"Breakfast project"},{tab:"Ingredients",name:"Oat flour",detail:"Grains"}];return e.jsxs(y,{children:[e.jsx(v,{render:e.jsx(n,{}),children:c||"Find a recipe"}),e.jsxs(b,{size:"search",closeLabel:"Close search",children:[e.jsx(g,{children:"Find a recipe"}),e.jsx(x,{children:"Search recipes by name."}),e.jsxs(T,{defaultValue:"Recipes",appearance:"underline",children:[e.jsxs("div",{className:"pf-search-story-frame",children:[e.jsxs("div",{className:"pf-search-story-query",children:[e.jsx(D,{"aria-hidden":"true"}),e.jsx(O,{appearance:"global-search",size:"medium",ref:p,"aria-label":"Recipe name",value:l,onChange:t=>u(t.target.value)})]}),e.jsx(j,{"aria-label":"Search in",fullWidth:!0,scrollable:!0,divider:"control",children:d.map(({tab:t})=>e.jsx(S,{value:t,children:t},t))})]}),e.jsx("div",{className:"pf-search-story-filters",children:e.jsx(n,{type:"button",size:"small",emphasis:r?"secondary":"ghost","aria-pressed":r,onClick:()=>m(!r),children:"Favorites only"})}),d.map(({tab:t,name:a,detail:f})=>e.jsx(C,{value:t,flush:!0,children:e.jsx("div",{className:"pf-search-story-results",children:!r&&a.toLowerCase().includes(l.trim().toLowerCase())?e.jsx(R,{density:"compact",wrap:!0,label:e.jsx(i,{render:e.jsx("span",{}),variant:"body-compact",weight:"bold",children:a}),description:e.jsx(i,{render:e.jsx("span",{}),variant:"caption",tone:"muted",weight:"medium",children:f}),onClick:()=>h(a),isActive:c===a}):e.jsxs("div",{className:"pf-search-story-empty",children:[e.jsx(N,{name:"search",size:"compact"}),e.jsxs("div",{role:"status",className:"pf-search-story-empty",children:[e.jsx(i,{children:"No items found."}),e.jsx(i,{variant:"body",tone:"muted",children:r?"Try another search or clear the filters.":"Try another search."})]}),r&&e.jsx(n,{type:"button",size:"small",emphasis:"tertiary",onClick:()=>{m(!1),p.current?.focus()},children:"Clear filters"})]})})},t))]})]})]})}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};const st=["SearchResults"];export{o as SearchResults,st as __namedExportsOrder,at as default};
