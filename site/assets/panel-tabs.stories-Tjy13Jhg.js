import{j as t,r as T}from"./iframe-DzJC_pz5.js";import{T as R,a as B,b as w,c as N}from"./tabs-BqbqSb_T.js";import{c as m}from"./cn-M6QGW1UD.js";import{P as x}from"./panel-tab-actions-Di1EoUuM.js";import{B as q}from"./button-DRCxaMDo.js";import{C as _}from"./copy-tkt0TZTS.js";import"./preload-helper-PPVm8Dsz.js";import"./TabsList-Bugbv3dA.js";import"./useControlled-CPcelwol.js";import"./useIsoLayoutEffect-1FWGX0fU.js";import"./useRenderElement-DI-VUEeH.js";import"./CompositeList-CURAb4Ht.js";import"./useCompositeListItem-HEnOTlFk.js";import"./reason-parts-B8AgFhvu.js";import"./owner-CvMgaIeV.js";import"./useBaseUiId-gQu3TFJH.js";import"./CompositeRoot-BDa92aEX.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./useButton-HFbwFBBg.js";import"./formatErrorMessage-ChoxhDD1.js";import"./DirectionContext-DbxmK-7G.js";import"./useCompositeItem-Cz2j5jb_.js";import"./inertValue-e_XlmhIm.js";import"./useOpenChangeComplete-Cp6n8meT.js";import"./index-C8X9fELO.js";import"./index-dBr8Gtx_.js";import"./useAnimationFrame-BX10vh-K.js";import"./useOnMount-BSItqQ9r.js";import"./useTransitionStatus-Wbou1yZJ.js";import"./clsx-B-dksMZM.js";import"./indicator-CloVE2AV.js";import"./Button-CvTGm8Oy.js";import"./loader-circle-C-XQISZq.js";import"./createLucideIcon-BpZ0CQ0g.js";function d({tabs:a,activeTab:n,onTabChange:s,"aria-label":i,tabsAlignment:l="start",tabActions:c,tabActionsClassName:p,contentSpacing:h="compact",appearance:u="default"}){const b=a.filter(e=>e.value!==""),g=a.find(e=>e.value===n),f=g?.tabActions||c,y=e=>{typeof e=="string"&&e&&s(e)};return t.jsxs(R,{value:n,onValueChange:y,appearance:"underline",className:"pf-panel-tabs","data-appearance":u,children:[t.jsx("div",{className:"pf-panel-tabs__bar",children:t.jsx(B,{"aria-label":i,className:m("pf-panel-tabs__list",g?.className),"data-align":l==="center"?"center":"start",children:b.map(e=>t.jsx(w,{value:e.value,disabled:e.disabled,className:m(!e.label&&"pf-panel-tabs__hidden"),children:e.label||e.value},e.value))})}),t.jsx(x,{separated:u==="workspace",className:p,children:f}),t.jsx("div",{className:"pf-panel-tabs__viewport","data-spacing":h,children:b.map(e=>t.jsx(N,{value:e.value,className:m("pf-panel-tabs__content",e.className),children:e.content},e.value))})]})}d.__docgenInfo={description:"A panel's tab row with an actions bar under it, then the active tab's content.",methods:[],displayName:"PanelTabs",props:{tabs:{required:!0,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:`{
  value: string;
  /** Render-only (may be JSX, e.g. a count badge). Use \`value\` for keys, lookups and aria text. Without a label the tab is hidden but its content can still be selected. */
  label?: ReactNode;
  content?: ReactNode;
  /** Replaces the panel's tab actions while this tab is active. */
  tabActions?: ReactNode;
  className?: string;
  disabled?: boolean;
}`,signature:{properties:[{key:"value",value:{name:"string",required:!0}},{key:"label",value:{name:"ReactNode",required:!1},description:"Render-only (may be JSX, e.g. a count badge). Use `value` for keys, lookups and aria text. Without a label the tab is hidden but its content can still be selected."},{key:"content",value:{name:"ReactNode",required:!1}},{key:"tabActions",value:{name:"ReactNode",required:!1},description:"Replaces the panel's tab actions while this tab is active."},{key:"className",value:{name:"string",required:!1}},{key:"disabled",value:{name:"boolean",required:!1}}]}}],raw:"PanelTabItem[]"},description:""},activeTab:{required:!0,tsType:{name:"string"},description:""},onTabChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: string) => void",signature:{arguments:[{type:{name:"string"},name:"value"}],return:{name:"void"}}},description:""},"aria-label":{required:!0,tsType:{name:"string"},description:"Names the tab list for assistive tech. Required: the TabsList needs an `aria-label`."},tabsAlignment:{required:!1,tsType:{name:"union",raw:'"start" | "center" | "end"',elements:[{name:"literal",value:'"start"'},{name:"literal",value:'"center"'},{name:"literal",value:'"end"'}]},description:"",defaultValue:{value:'"start"',computed:!1}},tabActions:{required:!1,tsType:{name:"ReactNode"},description:""},tabActionsClassName:{required:!1,tsType:{name:"string"},description:""},contentSpacing:{required:!1,tsType:{name:"union",raw:'"compact" | "none"',elements:[{name:"literal",value:'"compact"'},{name:"literal",value:'"none"'}]},description:"`none` drops the inset below the tab row, for content that brings its own.",defaultValue:{value:'"compact"',computed:!1}},appearance:{required:!1,tsType:{name:"union",raw:'"default" | "workspace"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"workspace"'}]},description:"",defaultValue:{value:'"default"',computed:!1}}}};const{expect:v,within:A}=__STORYBOOK_MODULE_TEST__;function C(a){const[n,s]=T.useState(a.activeTab);return t.jsx(d,{...a,activeTab:n,onTabChange:s})}const be={title:"Design System Package/PanelTabs",component:d,render:a=>t.jsx(C,{...a}),args:{"aria-label":"Recipe views",activeTab:"ingredients",onTabChange:()=>{},tabsAlignment:"start",appearance:"default",contentSpacing:"compact",tabActions:t.jsxs(q,{emphasis:"ghost",size:"small",children:[t.jsx(_,{"aria-hidden":!0}),"Copy"]}),tabs:[{value:"ingredients",label:"Ingredients",content:"Ingredient list"},{value:"nutrition",label:"Nutrition",content:"Nutrition table"},{value:"archived",label:"Archived",content:"Old",disabled:!0}]},argTypes:{tabsAlignment:{control:"inline-radio",options:["start","center"]},appearance:{control:"inline-radio",options:["default","workspace"]},contentSpacing:{control:"inline-radio",options:["compact","none"]}}},o={},r={args:{tabs:[{value:"ingredients",label:t.jsxs("span",{children:["Recipe",t.jsx("br",{}),"ingredients"]}),content:"Ingredient list"},{value:"nutrition",label:"Nutrition",content:"Nutrition table"}]},play:async({canvasElement:a})=>{const n=A(a),s=n.getByRole("button",{name:"Copy"}),i=n.getByRole("tablist").getBoundingClientRect().bottom,l=s.getBoundingClientRect().top,c=Math.max(...n.getAllByRole("tab").map(p=>p.getBoundingClientRect().bottom));await v(c).toBeLessThanOrEqual(i),await v(i).toBeLessThanOrEqual(l)}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    tabs: [{
      value: "ingredients",
      label: <span>
            Recipe
            <br />
            ingredients
          </span>,
      content: "Ingredient list"
    }, {
      value: "nutrition",
      label: "Nutrition",
      content: "Nutrition table"
    }]
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const actions = canvas.getByRole("button", {
      name: "Copy"
    });
    const listBottom = canvas.getByRole("tablist").getBoundingClientRect().bottom;
    const actionsTop = actions.getBoundingClientRect().top;
    const tabBottom = Math.max(...canvas.getAllByRole("tab").map(tab => tab.getBoundingClientRect().bottom));
    await expect(tabBottom).toBeLessThanOrEqual(listBottom);
    await expect(listBottom).toBeLessThanOrEqual(actionsTop);
  }
}`,...r.parameters?.docs?.source}}};const ge=["Playground","ActionsBelowTabs"];export{r as ActionsBelowTabs,o as Playground,ge as __namedExportsOrder,be as default};
