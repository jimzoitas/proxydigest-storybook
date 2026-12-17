import{r as m,j as e}from"./iframe-rrSocka_.js";import{D as d,g as u,a as h,c as g,h as b}from"./dialog-672_NEg0.js";import{B as x}from"./button-Ds6BQuGF.js";import{T as f,a as T,b as y,c as j}from"./tabs-CaGMXyeC.js";import{S as v}from"./search-CsDie7IJ.js";import{I as S}from"./input-a0QZnj7T.js";import{L as D}from"./list-item-Dh3KWRK0.js";import{T as a}from"./text-XlirqvKZ.js";import{E as C}from"./empty-state-illustration-CDJdcwwu.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./x-DDKDD65S.js";import"./createLucideIcon-BRKMT2FJ.js";import"./DialogRoot-BM6CXc32.js";import"./ReactStore-Bh0GOZ_3.js";import"./index-DIg7h-xP.js";import"./index-C3GEyLXd.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CICH0yrE.js";import"./useIsoLayoutEffect-CE65v6or.js";import"./useRenderElement-BFObgOOW.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-C_bCtbBT.js";import"./with-selector-gC4nVrun.js";import"./DialogTrigger-BbpSYsDT.js";import"./useOpenInteractionType-Biqa_lGn.js";import"./useTimeout-DENFLKEO.js";import"./useOnMount-BZTwmXZB.js";import"./useAnimationFrame-CN0VQa6R.js";import"./useValueAsRef-DiRETjf5.js";import"./FloatingRootStore-BJuPvnf1.js";import"./useOpenChangeComplete-hWzgIg0q.js";import"./useTransitionStatus-DdDUYgeE.js";import"./useValueChanged-BCidX2_9.js";import"./store-BNNKjPVJ.js";import"./useButton-DwAMj3wM.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DeD9fSln.js";import"./composite-DrRmP47D.js";import"./inertValue-vsbZtLiv.js";import"./usePopupHandleStore-Dt8T1uC-.js";import"./indicator-DhG2Ap7G.js";import"./Button-MT1bCCMa.js";import"./loader-circle-CfA4bhB0.js";import"./tabber-DQwUPgjv.js";import"./tabs-rail-B78TMWTC.js";import"./icon-r6Ym_dmH.js";import"./circle-alert-_j28rQSY.js";import"./triangle-alert-DMkgEoMw.js";import"./tooltip-BOuFNSLh.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-CFi8OVn8.js";import"./safePolygon-71G7SXed.js";import"./useFocus-J-86Ycvi.js";import"./FloatingPortalLite-AbTqXInH.js";import"./usePositioner-CxiHcXbI.js";import"./DirectionContext-uCzQZ_cT.js";import"./TabsList-C0C36U_i.js";import"./useControlled-DkTOp9NO.js";import"./CompositeList-CzwxS2T2.js";import"./useCompositeListItem-CjlC6HBt.js";import"./CompositeRoot-DZu25Dmq.js";import"./isElementDisabled-CwHw_lZC.js";import"./useCompositeItem-ByF3_yOv.js";import"./arrow-right-COYWeGjv.js";import"./dot-CwO9r9g3.js";/* empty css                    */import"./Input-DGZz8qMD.js";import"./useSetFieldFocused-D7X_dLKR.js";import"./chevron-right-JEsX98R2.js";import"./useRender-1-w79iKS.js";const Ye={title:"Design System Package/Patterns/Global Search"},i={parameters:{docs:{description:{story:"Search uses a 12px minimum side inset and a 10px radius. The control border and results frame belong to Global Search. Keep the compact row flexible for long translated names."}}},render:function(){const[s,p]=m.useState("Oat"),[o,l]=m.useState(""),n=[{tab:"Recipes",name:"Oat drink",detail:"Breakfast project"},{tab:"Ingredients",name:"Oat flour",detail:"Grains"}];return e.jsxs(d,{children:[e.jsx(u,{render:e.jsx(x,{}),children:o||"Find a recipe"}),e.jsxs(h,{size:"search",closeLabel:"Close search",children:[e.jsx(g,{children:"Find a recipe"}),e.jsx(b,{children:"Search recipes by name."}),e.jsxs(f,{defaultValue:"Recipes",appearance:"underline",children:[e.jsxs("div",{className:"pf-search-story-query",children:[e.jsx(v,{"aria-hidden":"true"}),e.jsx(S,{appearance:"global-search",size:"medium","aria-label":"Recipe name",value:s,onChange:t=>p(t.target.value)})]}),e.jsx(T,{"aria-label":"Search in",fullWidth:!0,children:n.map(({tab:t})=>e.jsx(y,{value:t,children:t},t))}),n.map(({tab:t,name:r,detail:c})=>e.jsx(j,{value:t,flush:!0,children:e.jsx("div",{className:"pf-search-story-results",children:r.toLowerCase().includes(s.trim().toLowerCase())?e.jsx(D,{density:"compact",wrap:!0,label:e.jsx(a,{render:e.jsx("span",{}),variant:"body-compact",weight:"bold",children:r}),description:e.jsx(a,{render:e.jsx("span",{}),variant:"caption",tone:"muted",weight:"medium",children:c}),onClick:()=>l(r),isActive:o===r}):e.jsxs("div",{className:"pf-search-story-empty",role:"status",children:[e.jsx(C,{name:"search",size:"compact"}),e.jsx(a,{children:"No items found."}),e.jsx(a,{variant:"body",tone:"muted",children:"Try another search."})]})})},t))]})]})]})}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
