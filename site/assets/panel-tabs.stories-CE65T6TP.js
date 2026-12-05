import{j as t,r as T}from"./iframe-CQoO2a-g.js";import{T as R,a as B,b as w,c as N}from"./tabs-RGtkAEDY.js";import{c as m}from"./cn-M6QGW1UD.js";import{P as x}from"./panel-tab-actions-CeNzkuQI.js";import{B as q}from"./button-BmXxFVlr.js";import{C as _}from"./copy-CzxV0SwO.js";import"./preload-helper-PPVm8Dsz.js";import"./TabsList-tPsyQSbH.js";import"./useControlled-BIYuYHYa.js";import"./useIsoLayoutEffect-BWcCxQ9H.js";import"./useRenderElement-CsoAtTM_.js";import"./CompositeList-C-QesqLH.js";import"./useCompositeListItem-CDjNHjGy.js";import"./reason-parts-DHxvwJBG.js";import"./owner-CvMgaIeV.js";import"./useBaseUiId-C5njh3gc.js";import"./CompositeRoot-C_H6ulaW.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./useButton-CZw1uYus.js";import"./formatErrorMessage-ChoxhDD1.js";import"./DirectionContext-DADp9tUa.js";import"./useCompositeItem-D9WsIaCF.js";import"./inertValue-BLVThwlz.js";import"./useOpenChangeComplete-5x4t5_eK.js";import"./index-BFN_uSen.js";import"./index-BCh4S4-4.js";import"./useAnimationFrame-CCTOiuwZ.js";import"./useOnMount-DQd8bO6r.js";import"./useTransitionStatus-DJSB_R6Z.js";import"./clsx-B-dksMZM.js";import"./indicator-kFuZEQId.js";import"./Button-C7w7oeyi.js";import"./loader-circle-Dj68NZt_.js";import"./createLucideIcon-CgBoUIgm.js";function d({tabs:a,activeTab:n,onTabChange:s,"aria-label":i,tabsAlignment:l="start",tabActions:c,tabActionsClassName:p,contentSpacing:h="compact",appearance:u="default"}){const b=a.filter(e=>e.value!==""),g=a.find(e=>e.value===n),f=g?.tabActions||c,y=e=>{typeof e=="string"&&e&&s(e)};return t.jsxs(R,{value:n,onValueChange:y,appearance:"underline",className:"pf-panel-tabs","data-appearance":u,children:[t.jsx("div",{className:"pf-panel-tabs__bar",children:t.jsx(B,{"aria-label":i,className:m("pf-panel-tabs__list",g?.className),"data-align":l==="center"?"center":"start",children:b.map(e=>t.jsx(w,{value:e.value,disabled:e.disabled,className:m(!e.label&&"pf-panel-tabs__hidden"),children:e.label||e.value},e.value))})}),t.jsx(x,{separated:u==="workspace",className:p,children:f}),t.jsx("div",{className:"pf-panel-tabs__viewport","data-spacing":h,children:b.map(e=>t.jsx(N,{value:e.value,className:m("pf-panel-tabs__content",e.className),children:e.content},e.value))})]})}d.__docgenInfo={description:"A panel's tab row with an actions bar under it, then the active tab's content.",methods:[],displayName:"PanelTabs",props:{tabs:{required:!0,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:`{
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
