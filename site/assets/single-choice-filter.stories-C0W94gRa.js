import{j as i,r as m}from"./iframe-CS3kSfm4.js";import{S as l,F as p}from"./single-choice-filter-DDaIYkO-.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-COQ1A8DX.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-BZr1e4RO.js";import"./createLucideIcon-BkL0hUNu.js";import"./AccordionPanel-Cy-ZsUGs.js";import"./useControlled-BwYzAGV1.js";import"./useIsoLayoutEffect-BxyFeXel.js";import"./useRenderElement-9gsvmruX.js";import"./CompositeList-CxyW8QXU.js";import"./useCompositeListItem-qhgxsH18.js";import"./useBaseUiId-GI3z-vzD.js";import"./reason-parts-BmLHy4pd.js";import"./useCollapsiblePanel-DTUBCVtL.js";import"./useTransitionStatus--zUaM00B.js";import"./useAnimationFrame-D2iwu7vL.js";import"./useOnMount-CxZ_zbKU.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-Ctqf9_Zz.js";import"./useValueAsRef-D4chax2g.js";import"./useOpenChangeComplete-XPl8W6Kt.js";import"./index-9EZoFpgR.js";import"./index-_S8MUjfu.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-YFNugRXZ.js";import"./RadioGroup-qBDPDpIG.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-DeZBMq1-.js";import"./CompositeRoot-sBcDHx_0.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-D40uWz50.js";import"./CompositeItem-x4FPvLfz.js";import"./useCompositeItem-CXUVbJoa.js";import"./FieldItemContext-BhQyW8-d.js";import"./useAriaLabelledBy-CtrOrnBz.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-ebpmlmrM.js";import"./radio-group-Bx7mOsPa.js";/* empty css                 */import"./check-CXtEHDRh.js";import"./circle-CISCgNoz.js";import"./RadioIndicator-WNtM3dIE.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
