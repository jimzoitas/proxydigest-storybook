import{r as s,j as e}from"./iframe-CF2z4Ws0.js";import{D as y,a as v,b,d as g,e as x}from"./dialog--VLMODLI.js";import{B as n}from"./button-O-DCaYxd.js";import{T,a as j,b as S,c as C}from"./tabs-YuioGfdL.js";import{S as D}from"./search-Ds3JeCUu.js";import{I as O}from"./input-BITbo8K3.js";import{L as R}from"./list-item-CtfSx4hy.js";import{T as i}from"./text-DTPrcek4.js";import{E as N}from"./empty-state-illustration-BSjO9k15.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./x-D9X5Qe8c.js";import"./createLucideIcon-DYnutoXH.js";import"./DialogRoot-assXnN5g.js";import"./ReactStore-Diz_9EPI.js";import"./index-Ph_atVTc.js";import"./index-a-DXLTaZ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DpGyF_67.js";import"./useIsoLayoutEffect-CGVigsOD.js";import"./useRenderElement-BVlZt_kw.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Cjl83e0d.js";import"./with-selector-CWBhjIMH.js";import"./DialogTrigger-BpI8Jvt-.js";import"./useOpenInteractionType-Bmta83N9.js";import"./useTimeout-B77OUowz.js";import"./useOnMount-DfKOv3SJ.js";import"./useAnimationFrame-L-HbKs6Q.js";import"./useValueAsRef-tnYAwnbP.js";import"./FloatingRootStore-CVbGQO-X.js";import"./useOpenChangeComplete-B2xS3UzN.js";import"./useTransitionStatus-dfgLb1Df.js";import"./useValueChanged-A7HEWwG-.js";import"./store-DNZEgV7x.js";import"./useButton-Dm-T6542.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-BkmxpZzc.js";import"./composite-DrRmP47D.js";import"./inertValue-Dtvg3_Ul.js";import"./usePopupHandleStore-DcLp69LB.js";import"./indicator-DQcszl5F.js";import"./Button-BEr3LKH-.js";import"./loader-circle-3HMltRuU.js";import"./tabber-Bx4s8k5d.js";import"./tabs-rail-juqoPlZP.js";import"./icon-CvRLF7Q5.js";import"./circle-alert-CJYK4dmX.js";import"./triangle-alert-BkWY7fh-.js";import"./tooltip-Ccypcg_B.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-CKyoN9BS.js";import"./safePolygon-CZmMmq8T.js";import"./useFocus-BjcPp8Oc.js";import"./FloatingPortalLite-BrmeB071.js";import"./usePositioner-BNhB3pWF.js";import"./DirectionContext-DnvoCqye.js";import"./TabsList-CaJNXE_6.js";import"./useControlled-B9LLP6Zh.js";import"./CompositeList-D1Vpa01x.js";import"./useCompositeListItem-CKQWPvhI.js";import"./CompositeRoot-CRtRkbI1.js";import"./isElementDisabled-CwHw_lZC.js";import"./useCompositeItem-Cli1hXaG.js";import"./arrow-right-BUF9Ufoz.js";import"./dot-go892cDc.js";/* empty css                    */import"./Input-BIUJ-kzY.js";import"./useSetFieldFocused-C4f9SbYg.js";import"./chevron-right-BYqFSMj-.js";import"./useRender-BOSIaLtl.js";const et={title:"Design System Package/Patterns/Global Search"},o={parameters:{docs:{description:{story:"Search uses a 12px minimum side inset and a 10px radius. Use divider='control' on the underline list to match the Global Search field and results frame. Keep the compact row flexible for long translated names."}}},render:function(){const[l,u]=s.useState("Oat"),p=s.useRef(null),[r,m]=s.useState(!1),[c,h]=s.useState(""),d=[{tab:"Recipes",name:"Oat drink",detail:"Breakfast project"},{tab:"Ingredients",name:"Oat flour",detail:"Grains"}];return e.jsxs(y,{children:[e.jsx(v,{render:e.jsx(n,{}),children:c||"Find a recipe"}),e.jsxs(b,{size:"search",closeLabel:"Close search",children:[e.jsx(g,{children:"Find a recipe"}),e.jsx(x,{children:"Search recipes by name."}),e.jsxs(T,{defaultValue:"Recipes",appearance:"underline",children:[e.jsxs("div",{className:"pf-search-story-frame",children:[e.jsxs("div",{className:"pf-search-story-query",children:[e.jsx(D,{"aria-hidden":"true"}),e.jsx(O,{appearance:"global-search",size:"medium",ref:p,"aria-label":"Recipe name",value:l,onChange:t=>u(t.target.value)})]}),e.jsx(j,{"aria-label":"Search in",fullWidth:!0,scrollable:!0,divider:"control",children:d.map(({tab:t})=>e.jsx(S,{value:t,children:t},t))})]}),e.jsx("div",{className:"pf-search-story-filters",children:e.jsx(n,{type:"button",size:"small",emphasis:r?"secondary":"ghost","aria-pressed":r,onClick:()=>m(!r),children:"Favorites only"})}),d.map(({tab:t,name:a,detail:f})=>e.jsx(C,{value:t,flush:!0,children:e.jsx("div",{className:"pf-search-story-results",children:!r&&a.toLowerCase().includes(l.trim().toLowerCase())?e.jsx(R,{density:"compact",wrap:!0,label:e.jsx(i,{render:e.jsx("span",{}),variant:"body-compact",weight:"bold",children:a}),description:e.jsx(i,{render:e.jsx("span",{}),variant:"caption",tone:"muted",weight:"medium",children:f}),onClick:()=>h(a),isActive:c===a}):e.jsxs("div",{className:"pf-search-story-empty",children:[e.jsx(N,{name:"search",size:"compact"}),e.jsxs("div",{role:"status",className:"pf-search-story-empty",children:[e.jsx(i,{children:"No items found."}),e.jsx(i,{variant:"body",tone:"muted",children:r?"Try another search or clear the filters.":"Try another search."})]}),r&&e.jsx(n,{type:"button",size:"small",emphasis:"tertiary",onClick:()=>{m(!1),p.current?.focus()},children:"Clear filters"})]})})},t))]})]})]})}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
