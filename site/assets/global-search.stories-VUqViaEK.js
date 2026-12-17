import{r as m,j as e}from"./iframe-BD2waNhn.js";import{D as d,g as u,a as h,c as g,h as b}from"./dialog-BAWV45TH.js";import{B as x}from"./button-DNJC9x92.js";import{T as f,a as T,b as y,c as j}from"./tabs-RMFu5D8l.js";import{S as v}from"./search-BUPuR5Ju.js";import{I as S}from"./input-6xr-8L2J.js";import{L as D}from"./list-item-DaWvA4MT.js";import{T as a}from"./text-DblU7AND.js";import{E as C}from"./empty-state-illustration-DWAYEXaP.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./x-BJE2l3q8.js";import"./createLucideIcon-PwXM0laG.js";import"./DialogRoot-BeGWJBBU.js";import"./ReactStore-Ct5ltOk5.js";import"./index-B-BrVufA.js";import"./index-2jjsVgm-.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-3SJbOl0o.js";import"./useIsoLayoutEffect-C9C7UpMD.js";import"./useRenderElement--alhCZoI.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CEcGk5rx.js";import"./with-selector-CcFHducS.js";import"./DialogTrigger-D6B6ooNG.js";import"./useOpenInteractionType-Be2FyD-c.js";import"./useTimeout-BD5VG56h.js";import"./useOnMount-iKa73IdU.js";import"./useAnimationFrame-wXGdSPdm.js";import"./useValueAsRef-Bfi5QjcZ.js";import"./FloatingRootStore-CShdPg6L.js";import"./useOpenChangeComplete-BtHbyXY6.js";import"./useTransitionStatus-BaSC4M8s.js";import"./useValueChanged-DRBKmUq5.js";import"./store-8KTvJWRm.js";import"./useButton-PN3D1Buh.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DTlDAW_s.js";import"./composite-DrRmP47D.js";import"./inertValue-D1df8QvR.js";import"./usePopupHandleStore-C-t9O60c.js";import"./indicator-DaSX2zhJ.js";import"./Button-ChaSppOF.js";import"./loader-circle-Ds-LCrPr.js";import"./tabber-B_uY714D.js";import"./tabs-rail-CnwJW_gg.js";import"./icon-Cx4fPIsI.js";import"./circle-alert-CCQq8sdU.js";import"./triangle-alert-hoL3KyUT.js";import"./tooltip-l9KfCCoz.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-45sSzw6o.js";import"./safePolygon-yXvJXQSi.js";import"./useFocus-CYM-h7oz.js";import"./FloatingPortalLite-hhqiQbwy.js";import"./usePositioner-CD4wEun3.js";import"./DirectionContext-D4Hxc89L.js";import"./TabsList-5IFmyUqe.js";import"./useControlled-R0PMheR6.js";import"./CompositeList-B_Jnmj1X.js";import"./useCompositeListItem-DQ3Mgrut.js";import"./CompositeRoot-Cn6sDA1K.js";import"./isElementDisabled-CwHw_lZC.js";import"./useCompositeItem-DYuz4hFv.js";import"./arrow-right-DJpjpyI4.js";import"./dot-D2SAb8eJ.js";/* empty css                    */import"./Input-BLmQhG-h.js";import"./useSetFieldFocused-BWiNw-lx.js";import"./chevron-right-hDgtylIP.js";import"./useRender-d2jbbT91.js";const Ye={title:"Design System Package/Patterns/Global Search"},i={parameters:{docs:{description:{story:"Search uses a 12px minimum side inset and a 10px radius. The control border and results frame belong to Global Search. Keep the compact row flexible for long translated names."}}},render:function(){const[s,p]=m.useState("Oat"),[o,l]=m.useState(""),n=[{tab:"Recipes",name:"Oat drink",detail:"Breakfast project"},{tab:"Ingredients",name:"Oat flour",detail:"Grains"}];return e.jsxs(d,{children:[e.jsx(u,{render:e.jsx(x,{}),children:o||"Find a recipe"}),e.jsxs(h,{size:"search",closeLabel:"Close search",children:[e.jsx(g,{children:"Find a recipe"}),e.jsx(b,{children:"Search recipes by name."}),e.jsxs(f,{defaultValue:"Recipes",appearance:"underline",children:[e.jsxs("div",{className:"pf-search-story-query",children:[e.jsx(v,{"aria-hidden":"true"}),e.jsx(S,{appearance:"global-search",size:"medium","aria-label":"Recipe name",value:s,onChange:t=>p(t.target.value)})]}),e.jsx(T,{"aria-label":"Search in",fullWidth:!0,children:n.map(({tab:t})=>e.jsx(y,{value:t,children:t},t))}),n.map(({tab:t,name:r,detail:c})=>e.jsx(j,{value:t,flush:!0,children:e.jsx("div",{className:"pf-search-story-results",children:r.toLowerCase().includes(s.trim().toLowerCase())?e.jsx(D,{density:"compact",wrap:!0,label:e.jsx(a,{render:e.jsx("span",{}),variant:"body-compact",weight:"bold",children:r}),description:e.jsx(a,{render:e.jsx("span",{}),variant:"caption",tone:"muted",weight:"medium",children:c}),onClick:()=>l(r),isActive:o===r}):e.jsxs("div",{className:"pf-search-story-empty",role:"status",children:[e.jsx(C,{name:"search",size:"compact"}),e.jsx(a,{children:"No items found."}),e.jsx(a,{variant:"body",tone:"muted",children:"Try another search."})]})})},t))]})]})]})}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
