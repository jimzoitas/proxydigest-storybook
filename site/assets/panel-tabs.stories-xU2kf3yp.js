import{j as t,r as y}from"./iframe-DdmS-fNz.js";import{T as R,a as w,b as B,c as C}from"./tabs-COMfdNUX.js";import{c as g}from"./cn-M6QGW1UD.js";import{P as N}from"./panel-tab-actions-De4IKFpw.js";import{B as x}from"./button-05KfsINF.js";import{C as _}from"./copy-Cnv6iZ5I.js";import"./preload-helper-PPVm8Dsz.js";import"./icon-DSZ-AyaJ.js";import"./indicator-D-zQQ7-w.js";import"./arrow-right-DDLXy-Jl.js";import"./createLucideIcon-sZc0XTcT.js";import"./dot-C98AYcsf.js";import"./TabsList-MxAPbSwf.js";import"./useControlled-C0KEhUbQ.js";import"./useIsoLayoutEffect-nsFW-ifx.js";import"./useRenderElement-BMpJ4-5r.js";import"./CompositeList-Dt3fHjc_.js";import"./useCompositeListItem-DE_lbDqt.js";import"./reason-parts-DEDLZVwP.js";import"./owner-CvMgaIeV.js";import"./useBaseUiId-B7-HydOK.js";import"./CompositeRoot-CZt6af-q.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./useButton-BXd4vNVj.js";import"./formatErrorMessage-ChoxhDD1.js";import"./DirectionContext-YCngWWIw.js";import"./useCompositeItem-DoxRFD2-.js";import"./inertValue-DkJS263h.js";import"./useOpenChangeComplete-DnMIqHce.js";import"./index-BrZxfEcW.js";import"./index-9ewbYbSk.js";import"./useAnimationFrame-BxQCaqRs.js";import"./useOnMount--sR7I9EZ.js";import"./useTransitionStatus-rFGGVKUU.js";import"./clsx-B-dksMZM.js";import"./Button-D8YUXeYk.js";import"./loader-circle-RMskxaMV.js";function v({tabs:a,activeTab:n,onTabChange:s,"aria-label":o,tabsAlignment:i="start",tabActions:b,tabActionsClassName:r,contentSpacing:l="compact",appearance:c="default"}){const p=a.filter(e=>e.value!==""),h=a.find(e=>e.value===n),f=h?.tabActions||b,T=e=>{typeof e=="string"&&e&&s(e)};return t.jsxs(R,{value:n,onValueChange:T,appearance:"underline",className:"pf-panel-tabs","data-appearance":c,children:[t.jsx("div",{className:"pf-panel-tabs__bar",children:t.jsx(w,{"aria-label":o,className:g("pf-panel-tabs__list",h?.className),"data-align":i==="center"?"center":"start",children:p.map(e=>t.jsx(B,{value:e.value,disabled:e.disabled,className:g(!e.label&&"pf-panel-tabs__hidden"),children:e.label||e.value},e.value))})}),t.jsx(N,{separated:c==="workspace",className:r,children:f}),t.jsx("div",{className:"pf-panel-tabs__viewport","data-spacing":l,children:p.map(e=>t.jsx(C,{value:e.value,className:g("pf-panel-tabs__content",e.className),children:e.content},e.value))})]})}v.__docgenInfo={description:"A panel's tab row with an actions bar under it, then the active tab's content.",methods:[],displayName:"PanelTabs",props:{tabs:{required:!0,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:`{
  value: string;
  /** Render-only (may be JSX, e.g. a count badge). Use \`value\` for keys, lookups and aria text. Without a label the tab is hidden but its content can still be selected. */
  label?: ReactNode;
  content?: ReactNode;
  /** Replaces the panel's tab actions while this tab is active. */
  tabActions?: ReactNode;
  className?: string;
  disabled?: boolean;
}`,signature:{properties:[{key:"value",value:{name:"string",required:!0}},{key:"label",value:{name:"ReactNode",required:!1},description:"Render-only (may be JSX, e.g. a count badge). Use `value` for keys, lookups and aria text. Without a label the tab is hidden but its content can still be selected."},{key:"content",value:{name:"ReactNode",required:!1}},{key:"tabActions",value:{name:"ReactNode",required:!1},description:"Replaces the panel's tab actions while this tab is active."},{key:"className",value:{name:"string",required:!1}},{key:"disabled",value:{name:"boolean",required:!1}}]}}],raw:"PanelTabItem[]"},description:""},activeTab:{required:!0,tsType:{name:"string"},description:""},onTabChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: string) => void",signature:{arguments:[{type:{name:"string"},name:"value"}],return:{name:"void"}}},description:""},"aria-label":{required:!0,tsType:{name:"string"},description:"Names the tab list for assistive tech. Required: the TabsList needs an `aria-label`."},tabsAlignment:{required:!1,tsType:{name:"union",raw:'"start" | "center" | "end"',elements:[{name:"literal",value:'"start"'},{name:"literal",value:'"center"'},{name:"literal",value:'"end"'}]},description:"",defaultValue:{value:'"start"',computed:!1}},tabActions:{required:!1,tsType:{name:"ReactNode"},description:""},tabActionsClassName:{required:!1,tsType:{name:"string"},description:""},contentSpacing:{required:!1,tsType:{name:"union",raw:'"compact" | "none"',elements:[{name:"literal",value:'"compact"'},{name:"literal",value:'"none"'}]},description:"`none` drops the inset below the tab row, for content that brings its own.",defaultValue:{value:'"compact"',computed:!1}},appearance:{required:!1,tsType:{name:"union",raw:'"default" | "workspace"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"workspace"'}]},description:"",defaultValue:{value:'"default"',computed:!1}}}};const{expect:d,within:A}=__STORYBOOK_MODULE_TEST__;function q(a){const[n,s]=y.useState(a.activeTab);return t.jsx(v,{...a,activeTab:n,onTabChange:s})}const he={title:"Design System Package/PanelTabs",component:v,render:a=>t.jsx(q,{...a}),args:{"aria-label":"Recipe views",activeTab:"ingredients",onTabChange:()=>{},tabsAlignment:"start",appearance:"default",contentSpacing:"compact",tabActions:t.jsxs(x,{emphasis:"ghost",size:"small",children:[t.jsx(_,{"aria-hidden":!0}),"Copy"]}),tabs:[{value:"ingredients",label:"Ingredients",content:"Ingredient list"},{value:"nutrition",label:"Nutrition",content:"Nutrition table"},{value:"archived",label:"Archived",content:"Old",disabled:!0}]},argTypes:{tabsAlignment:{control:"inline-radio",options:["start","center"]},appearance:{control:"inline-radio",options:["default","workspace"]},contentSpacing:{control:"inline-radio",options:["compact","none"]}}},m={},u={args:{tabs:[{value:"ingredients",label:t.jsxs("span",{children:["Recipe",t.jsx("br",{}),"ingredients"]}),content:"Ingredient list"},{value:"nutrition",label:"Nutrition",content:"Nutrition table"}]},play:async({canvasElement:a})=>{const n=A(a),s=n.getByRole("button",{name:"Copy"}),o=n.getByRole("tablist"),i=o.getBoundingClientRect(),b=s.getBoundingClientRect().top;if(await d(i.bottom).toBeLessThanOrEqual(b),i.width>0){const r=o.parentElement;if(!r)throw new Error("The tab list must be inside its row.");const l=r.getBoundingClientRect();await d(i.left).toBeCloseTo(l.left),await d(i.right).toBeCloseTo(l.right);const c=i.bottom-parseFloat(getComputedStyle(o).borderBottomWidth);await Promise.all(n.getAllByRole("tab").map(p=>d(p.getBoundingClientRect().bottom).toBeCloseTo(c)))}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:"{}",...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
    const list = canvas.getByRole("tablist");
    const listRect = list.getBoundingClientRect();
    const actionsTop = actions.getBoundingClientRect().top;
    await expect(listRect.bottom).toBeLessThanOrEqual(actionsTop);
    if (listRect.width > 0) {
      const bar = list.parentElement;
      if (!bar) throw new Error("The tab list must be inside its row.");
      const barRect = bar.getBoundingClientRect();
      await expect(listRect.left).toBeCloseTo(barRect.left);
      await expect(listRect.right).toBeCloseTo(barRect.right);
      const dividerTop = listRect.bottom - parseFloat(getComputedStyle(list).borderBottomWidth);
      await Promise.all(canvas.getAllByRole("tab").map(tab => expect(tab.getBoundingClientRect().bottom).toBeCloseTo(dividerTop)));
    }
  }
}`,...u.parameters?.docs?.source}}};const fe=["Playground","ActionsBelowTabs"];export{u as ActionsBelowTabs,m as Playground,fe as __namedExportsOrder,he as default};
