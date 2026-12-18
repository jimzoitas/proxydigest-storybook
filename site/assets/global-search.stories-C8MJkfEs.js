import{r as s,j as e}from"./iframe-Dmyngb4V.js";import{D as y,g as v,a as g,c as b,h as x}from"./dialog-Cywx_FIu.js";import{B as n}from"./button-OL4EUb5D.js";import{T,a as j,b as S,c as C}from"./tabs-ClqWL0aW.js";import{S as D}from"./search-DHCYR97H.js";import{I as O}from"./input-B4YyGeXr.js";import{L as R}from"./list-item-BION8ndI.js";import{T as i}from"./text-BHA23-3w.js";import{E as N}from"./empty-state-illustration-DeZdkb8t.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./x-BmKyvWml.js";import"./createLucideIcon-JdDLLUQY.js";import"./DialogRoot-DaVR1q1I.js";import"./ReactStore-LDacODwM.js";import"./index-BbyXlttI.js";import"./index-BfUWrE72.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Du4czrXG.js";import"./useIsoLayoutEffect-CzffXN8j.js";import"./useRenderElement-B1YAQvgS.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-ZQ_yBXiM.js";import"./with-selector-CWTQEFPA.js";import"./DialogTrigger-Cib8rYZf.js";import"./useOpenInteractionType-C1_ULxCe.js";import"./useTimeout-XQb_tROR.js";import"./useOnMount-BpUexqoz.js";import"./useAnimationFrame-B5uLvDAm.js";import"./useValueAsRef-CUrVVf3V.js";import"./FloatingRootStore-DpEmV2YM.js";import"./useOpenChangeComplete-D6xI54gw.js";import"./useTransitionStatus-scB9qa2X.js";import"./useValueChanged-Bya6pv8p.js";import"./store-DFRJqBcJ.js";import"./useButton-QOnxzq6X.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-1t8gcawr.js";import"./composite-DrRmP47D.js";import"./inertValue-C659g-sp.js";import"./usePopupHandleStore-Bte6ha46.js";import"./indicator-XT1XiMED.js";import"./Button-C_neze80.js";import"./loader-circle-DNIKrxMG.js";import"./tabber-DnF884Cx.js";import"./tabs-rail-DdJkMRR9.js";import"./icon-DWy0WQOx.js";import"./circle-alert-CMPzeh4Q.js";import"./triangle-alert-DNJo_hFl.js";import"./tooltip-BQtLMPfe.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-CGjAFkxb.js";import"./safePolygon-CfyvACTU.js";import"./useFocus-BMCLtAJE.js";import"./FloatingPortalLite-CoC1YkYs.js";import"./usePositioner-DU6me53k.js";import"./DirectionContext-DtFFlKuG.js";import"./TabsList-G07VkjTt.js";import"./useControlled-C6xPHDDD.js";import"./CompositeList-Cgh2raBd.js";import"./useCompositeListItem-BAgwE973.js";import"./CompositeRoot-BYkGJDPI.js";import"./isElementDisabled-CwHw_lZC.js";import"./useCompositeItem-Cg_zRggx.js";import"./arrow-right-mxHMCad-.js";import"./dot-B549R5ZO.js";/* empty css                    */import"./Input-3hz-oOv1.js";import"./useSetFieldFocused-DzSOvDcp.js";import"./chevron-right-CeBj3_iG.js";import"./useRender-ahbmlYll.js";const et={title:"Design System Package/Patterns/Global Search"},o={parameters:{docs:{description:{story:"Search uses a 12px minimum side inset and a 10px radius. Use divider='control' on the underline list to match the Global Search field and results frame. Keep the compact row flexible for long translated names."}}},render:function(){const[l,u]=s.useState("Oat"),p=s.useRef(null),[r,m]=s.useState(!1),[c,h]=s.useState(""),d=[{tab:"Recipes",name:"Oat drink",detail:"Breakfast project"},{tab:"Ingredients",name:"Oat flour",detail:"Grains"}];return e.jsxs(y,{children:[e.jsx(v,{render:e.jsx(n,{}),children:c||"Find a recipe"}),e.jsxs(g,{size:"search",closeLabel:"Close search",children:[e.jsx(b,{children:"Find a recipe"}),e.jsx(x,{children:"Search recipes by name."}),e.jsxs(T,{defaultValue:"Recipes",appearance:"underline",children:[e.jsxs("div",{className:"pf-search-story-frame",children:[e.jsxs("div",{className:"pf-search-story-query",children:[e.jsx(D,{"aria-hidden":"true"}),e.jsx(O,{appearance:"global-search",size:"medium",ref:p,"aria-label":"Recipe name",value:l,onChange:t=>u(t.target.value)})]}),e.jsx(j,{"aria-label":"Search in",fullWidth:!0,scrollable:!0,divider:"control",children:d.map(({tab:t})=>e.jsx(S,{value:t,children:t},t))})]}),e.jsx("div",{className:"pf-search-story-filters",children:e.jsx(n,{type:"button",size:"small",emphasis:r?"secondary":"ghost","aria-pressed":r,onClick:()=>m(!r),children:"Favorites only"})}),d.map(({tab:t,name:a,detail:f})=>e.jsx(C,{value:t,flush:!0,children:e.jsx("div",{className:"pf-search-story-results",children:!r&&a.toLowerCase().includes(l.trim().toLowerCase())?e.jsx(R,{density:"compact",wrap:!0,label:e.jsx(i,{render:e.jsx("span",{}),variant:"body-compact",weight:"bold",children:a}),description:e.jsx(i,{render:e.jsx("span",{}),variant:"caption",tone:"muted",weight:"medium",children:f}),onClick:()=>h(a),isActive:c===a}):e.jsxs("div",{className:"pf-search-story-empty",children:[e.jsx(N,{name:"search",size:"compact"}),e.jsxs("div",{role:"status",className:"pf-search-story-empty",children:[e.jsx(i,{children:"No items found."}),e.jsx(i,{variant:"body",tone:"muted",children:r?"Try another search or clear the filters.":"Try another search."})]}),r&&e.jsx(n,{type:"button",size:"small",emphasis:"tertiary",onClick:()=>{m(!1),p.current?.focus()},children:"Clear filters"})]})})},t))]})]})]})}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
