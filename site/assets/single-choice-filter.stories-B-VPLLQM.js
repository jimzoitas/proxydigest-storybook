import{j as i,r as m}from"./iframe-tkSE8R2S.js";import{S as l,F as p}from"./single-choice-filter-B9E6YjQc.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-CgMOEDy9.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-Clp7ViV2.js";import"./createLucideIcon-CQ4B5uoQ.js";import"./AccordionPanel-CtZ06C6D.js";import"./useControlled-D3Q0lFcc.js";import"./useIsoLayoutEffect-2lx47PWU.js";import"./useRenderElement-BmzAvjTt.js";import"./CompositeList-B0yUgCHw.js";import"./useCompositeListItem-BfuhGRNU.js";import"./useBaseUiId-B1vqLJrY.js";import"./reason-parts-CDEVYBDw.js";import"./useCollapsiblePanel-BgV02Dny.js";import"./useTransitionStatus-DqNNCkYo.js";import"./useAnimationFrame-lWsQjhJJ.js";import"./useOnMount-aVdxNjhU.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-ClEssGrW.js";import"./useValueAsRef-BWTBGuur.js";import"./useOpenChangeComplete-BKqPLO7I.js";import"./index-J3pbaz_4.js";import"./index-Bi3LR-Xh.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-Co16DyAs.js";import"./RadioGroup-_L2lFVmY.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-F8JH5ABf.js";import"./CompositeRoot-BuPfbb1I.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-DXRsYGcm.js";import"./CompositeItem-Dc0UGPAC.js";import"./useCompositeItem-B80qE9nN.js";import"./FieldItemContext-CWcg8_az.js";import"./useAriaLabelledBy-BhQcsoTy.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-DlU8on5t.js";import"./radio-group-Du6bQHPD.js";/* empty css                 */import"./check-BXeNfEiO.js";import"./circle-BSijJMjL.js";import"./RadioIndicator-DsHjSCaA.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    value: "shared"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("radio", {
      name: "Shared with me"
    })).toBeChecked();
    await userEvent.click(canvas.getByRole("button", {
      name: "Clear Owner filter"
    }));
    await expect(canvas.getByRole("radio", {
      name: "All"
    })).toBeChecked();
    await expect(canvas.getByRole("button", {
      name: "Owner"
    })).toHaveFocus();
  }
}`,...a.parameters?.docs?.source}}};const ce=["Owner","RestoredSelection"];export{o as Owner,a as RestoredSelection,ce as __namedExportsOrder,pe as default};
