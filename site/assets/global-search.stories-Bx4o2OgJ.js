import{r as m,j as e}from"./iframe-BGrzGH8q.js";import{D as d,g as u,a as h,c as g,h as b}from"./dialog-mXWq1FST.js";import{B as x}from"./button-Byl1B1_2.js";import{T as f,a as T,b as y,c as j}from"./tabs-Gj3M3rHM.js";import{S as v}from"./search-C6NFOoRm.js";import{I as S}from"./input-B53xmRVB.js";import{L as D}from"./list-item-BqZzIxR4.js";import{T as a}from"./text-BdNSIvO3.js";import{E as C}from"./empty-state-illustration-DXroY6Bg.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./x-CLJ7auEx.js";import"./createLucideIcon-Bo6E_Hfg.js";import"./DialogRoot-ChL7oIwo.js";import"./ReactStore-BIDb7Pxj.js";import"./index-DTyQGeuP.js";import"./index-C6L-0tFr.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-N81TDxoK.js";import"./useIsoLayoutEffect-CYsOOd49.js";import"./useRenderElement-BBkIDt0X.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-C1thNkoY.js";import"./with-selector-D2DMPS3T.js";import"./DialogTrigger-CTquWRFQ.js";import"./useOpenInteractionType-SJPfIJf9.js";import"./useTimeout-DcIy0l5D.js";import"./useOnMount-CIRf7aXT.js";import"./useAnimationFrame-Cj_KPkJJ.js";import"./useValueAsRef-C3ers6P_.js";import"./FloatingRootStore-DlXDNJyU.js";import"./useOpenChangeComplete-CK2SU7J3.js";import"./useTransitionStatus-CpIyT6SW.js";import"./useValueChanged-Ba5YN2yE.js";import"./store-Uw5odi5y.js";import"./useButton-DoNw6nma.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CnGNlUKN.js";import"./composite-DrRmP47D.js";import"./inertValue-CqoeDb8X.js";import"./usePopupHandleStore-CRPqOUWQ.js";import"./indicator-BULCFvv8.js";import"./Button-CUq15Z3A.js";import"./loader-circle-Cxis2zkO.js";import"./tabber-CLRQDCnt.js";import"./tabs-rail-0SDo2GpZ.js";import"./icon-Mhpdx2lw.js";import"./circle-alert-Bf31M9FJ.js";import"./triangle-alert-D8keznTD.js";import"./tooltip-CqX62KC_.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-9astACDf.js";import"./safePolygon-aWU72sSx.js";import"./useFocus-8NVTu9pg.js";import"./FloatingPortalLite-hsP3yWUj.js";import"./usePositioner-BLJLL_Dz.js";import"./DirectionContext-3Z9vzXjs.js";import"./TabsList-6dJPxkXe.js";import"./useControlled-b0ZehINh.js";import"./CompositeList-BFAu26g7.js";import"./useCompositeListItem-BWTvd20c.js";import"./CompositeRoot-DIRCG44W.js";import"./isElementDisabled-CwHw_lZC.js";import"./useCompositeItem-05r3ODE3.js";import"./arrow-right-nXeTNzdy.js";import"./dot-U9MGYuo_.js";/* empty css                    */import"./Input-s2DeCZnH.js";import"./useSetFieldFocused-IzjMkRH5.js";import"./chevron-right-BfCgj_qB.js";import"./useRender-B6aaJ1tP.js";const Ye={title:"Design System Package/Patterns/Global Search"},i={parameters:{docs:{description:{story:"Search uses a 12px minimum side inset and a 10px radius. The control border and results frame belong to Global Search. Keep the compact row flexible for long translated names."}}},render:function(){const[s,p]=m.useState("Oat"),[o,l]=m.useState(""),n=[{tab:"Recipes",name:"Oat drink",detail:"Breakfast project"},{tab:"Ingredients",name:"Oat flour",detail:"Grains"}];return e.jsxs(d,{children:[e.jsx(u,{render:e.jsx(x,{}),children:o||"Find a recipe"}),e.jsxs(h,{size:"search",closeLabel:"Close search",children:[e.jsx(g,{children:"Find a recipe"}),e.jsx(b,{children:"Search recipes by name."}),e.jsxs(f,{defaultValue:"Recipes",appearance:"underline",children:[e.jsxs("div",{className:"pf-search-story-query",children:[e.jsx(v,{"aria-hidden":"true"}),e.jsx(S,{appearance:"global-search",size:"medium","aria-label":"Recipe name",value:s,onChange:t=>p(t.target.value)})]}),e.jsx(T,{"aria-label":"Search in",fullWidth:!0,children:n.map(({tab:t})=>e.jsx(y,{value:t,children:t},t))}),n.map(({tab:t,name:r,detail:c})=>e.jsx(j,{value:t,flush:!0,children:e.jsx("div",{className:"pf-search-story-results",children:r.toLowerCase().includes(s.trim().toLowerCase())?e.jsx(D,{density:"compact",wrap:!0,label:e.jsx(a,{render:e.jsx("span",{}),variant:"body-compact",weight:"bold",children:r}),description:e.jsx(a,{render:e.jsx("span",{}),variant:"caption",tone:"muted",weight:"medium",children:c}),onClick:()=>l(r),isActive:o===r}):e.jsxs("div",{className:"pf-search-story-empty",role:"status",children:[e.jsx(C,{name:"search",size:"compact"}),e.jsx(a,{children:"No items found."}),e.jsx(a,{variant:"body",tone:"muted",children:"Try another search."})]})})},t))]})]})]})}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Search uses a 12px minimum side inset and a 10px radius. The control border and results frame belong to Global Search. Keep the compact row flexible for long translated names."
      }
    }
  },
  render: function SearchResultsExample() {
    const [query, setQuery] = useState("Oat");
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
            <div className="pf-search-story-query">
              <SearchIcon aria-hidden="true" />
              <Input appearance="global-search" size="medium" aria-label="Recipe name" value={query} onChange={event => setQuery(event.target.value)} />
            </div>
            <TabsList aria-label="Search in" fullWidth>
              {groups.map(({
              tab
            }) => <TabsTrigger key={tab} value={tab}>
                  {tab}
                </TabsTrigger>)}
            </TabsList>
            {groups.map(({
            tab,
            name,
            detail
          }) => <TabsContent key={tab} value={tab} flush>
                <div className="pf-search-story-results">
                  {name.toLowerCase().includes(query.trim().toLowerCase()) ? <ListItem density="compact" wrap label={<Text render={<span />} variant="body-compact" weight="bold">
                          {name}
                        </Text>} description={<Text render={<span />} variant="caption" tone="muted" weight="medium">
                          {detail}
                        </Text>} onClick={() => setSelected(name)} isActive={selected === name} /> : <div className="pf-search-story-empty" role="status">
                      <EmptyStateIllustration name="search" size="compact" />
                      <Text>No items found.</Text>
                      <Text variant="body" tone="muted">
                        Try another search.
                      </Text>
                    </div>}
                </div>
              </TabsContent>)}
          </Tabs>
        </DialogContent>
      </Dialog>;
  }
}`,...i.parameters?.docs?.source}}};const Ze=["SearchResults"];export{i as SearchResults,Ze as __namedExportsOrder,Ye as default};
