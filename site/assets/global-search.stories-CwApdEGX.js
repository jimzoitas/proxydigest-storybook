import{r as s,j as e}from"./iframe-BsWaDHqt.js";import{D as y,g as v,a as g,c as b,h as x}from"./dialog-TRY_oLIh.js";import{B as n}from"./button-CV74HhFw.js";import{T,a as j,b as S,c as C}from"./tabs-Cn6xUAab.js";import{S as D}from"./search-DTbiCDKB.js";import{I as O}from"./input-Eei1BfPS.js";import{L as R}from"./list-item-D-4oTPrj.js";import{T as i}from"./text-neSd8S0U.js";import{E as N}from"./empty-state-illustration-CzB2tY8D.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./x-BH94DT2E.js";import"./createLucideIcon-BwWV958F.js";import"./DialogRoot-D_FkMhY0.js";import"./ReactStore-BZREs-q4.js";import"./index-DokLtWjg.js";import"./index-DCLdR4tR.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DuLMboct.js";import"./useIsoLayoutEffect-D8yGS0D4.js";import"./useRenderElement-CvKsBIkS.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BHp_Fndy.js";import"./with-selector-D63AQ2dE.js";import"./DialogTrigger-DlwHB8Uj.js";import"./useOpenInteractionType-CQWpJFJw.js";import"./useTimeout-P-2zoOBN.js";import"./useOnMount-80rbhp9Y.js";import"./useAnimationFrame-Cho3v70D.js";import"./useValueAsRef-C9f1SXAP.js";import"./FloatingRootStore-vwZhWK0l.js";import"./useOpenChangeComplete-CydM2L56.js";import"./useTransitionStatus-D8NKz7cX.js";import"./useValueChanged-Coqvi3_Q.js";import"./store-CDd-jmt-.js";import"./useButton-CSbK7IT3.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DBUiQmlb.js";import"./composite-DrRmP47D.js";import"./inertValue-luyojy8A.js";import"./usePopupHandleStore-DnL5LCl_.js";import"./indicator-Dt_aAk6j.js";import"./Button-BN6Edcgj.js";import"./loader-circle-D8zYGmHq.js";import"./tabber-BOdr89V-.js";import"./tabs-rail-CmKt6X7Z.js";import"./icon-b6obNQsY.js";import"./circle-alert-DcQtf_on.js";import"./triangle-alert-CCUBawVQ.js";import"./tooltip-DzF2DyZd.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-DrVKTXAq.js";import"./safePolygon-BfUCPz2V.js";import"./useFocus-DlhggLb5.js";import"./FloatingPortalLite-CWv7SJL4.js";import"./usePositioner-UbG21dYw.js";import"./DirectionContext-BntDsCmm.js";import"./TabsList-BJykcmH6.js";import"./useControlled-Ha97C00z.js";import"./CompositeList-hAHtTOt3.js";import"./useCompositeListItem-EW1xUIq6.js";import"./CompositeRoot-DEWAdNtU.js";import"./isElementDisabled-CwHw_lZC.js";import"./useCompositeItem-BOZOkZwv.js";import"./arrow-right-CLhVxr6R.js";import"./dot-D1i9LdBj.js";/* empty css                    */import"./Input-BTDmGaIJ.js";import"./useSetFieldFocused-BxolmXdq.js";import"./chevron-right-LIvoIX-P.js";import"./useRender-CK7ouiCC.js";const et={title:"Design System Package/Patterns/Global Search"},o={parameters:{docs:{description:{story:"Search uses a 12px minimum side inset and a 10px radius. Use divider='control' on the underline list to match the Global Search field and results frame. Keep the compact row flexible for long translated names."}}},render:function(){const[l,u]=s.useState("Oat"),p=s.useRef(null),[r,m]=s.useState(!1),[c,h]=s.useState(""),d=[{tab:"Recipes",name:"Oat drink",detail:"Breakfast project"},{tab:"Ingredients",name:"Oat flour",detail:"Grains"}];return e.jsxs(y,{children:[e.jsx(v,{render:e.jsx(n,{}),children:c||"Find a recipe"}),e.jsxs(g,{size:"search",closeLabel:"Close search",children:[e.jsx(b,{children:"Find a recipe"}),e.jsx(x,{children:"Search recipes by name."}),e.jsxs(T,{defaultValue:"Recipes",appearance:"underline",children:[e.jsxs("div",{className:"pf-search-story-frame",children:[e.jsxs("div",{className:"pf-search-story-query",children:[e.jsx(D,{"aria-hidden":"true"}),e.jsx(O,{appearance:"global-search",size:"medium",ref:p,"aria-label":"Recipe name",value:l,onChange:t=>u(t.target.value)})]}),e.jsx(j,{"aria-label":"Search in",fullWidth:!0,scrollable:!0,divider:"control",children:d.map(({tab:t})=>e.jsx(S,{value:t,children:t},t))})]}),e.jsx("div",{className:"pf-search-story-filters",children:e.jsx(n,{type:"button",size:"small",emphasis:r?"secondary":"ghost","aria-pressed":r,onClick:()=>m(!r),children:"Favorites only"})}),d.map(({tab:t,name:a,detail:f})=>e.jsx(C,{value:t,flush:!0,children:e.jsx("div",{className:"pf-search-story-results",children:!r&&a.toLowerCase().includes(l.trim().toLowerCase())?e.jsx(R,{density:"compact",wrap:!0,label:e.jsx(i,{render:e.jsx("span",{}),variant:"body-compact",weight:"bold",children:a}),description:e.jsx(i,{render:e.jsx("span",{}),variant:"caption",tone:"muted",weight:"medium",children:f}),onClick:()=>h(a),isActive:c===a}):e.jsxs("div",{className:"pf-search-story-empty",children:[e.jsx(N,{name:"search",size:"compact"}),e.jsxs("div",{role:"status",className:"pf-search-story-empty",children:[e.jsx(i,{children:"No items found."}),e.jsx(i,{variant:"body",tone:"muted",children:r?"Try another search or clear the filters.":"Try another search."})]}),r&&e.jsx(n,{type:"button",size:"small",emphasis:"tertiary",onClick:()=>{m(!1),p.current?.focus()},children:"Clear filters"})]})})},t))]})]})]})}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
