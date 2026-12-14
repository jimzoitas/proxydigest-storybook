import{j as i,r as m}from"./iframe-C1Uw95A1.js";import{S as l,F as p}from"./single-choice-filter-amaaoL93.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-Cb5fVr_B.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-B99tFxzd.js";import"./createLucideIcon-Behdp28i.js";import"./AccordionPanel-Ds1nj5GH.js";import"./useControlled-B3qBPoFO.js";import"./useIsoLayoutEffect-DrDra11v.js";import"./useRenderElement-BOUFbijY.js";import"./CompositeList-BPlJJpHB.js";import"./useCompositeListItem-CywxFNcW.js";import"./useBaseUiId-BuWQ5Vuy.js";import"./reason-parts-Da4ugyFp.js";import"./useCollapsiblePanel-BeUg6Fq2.js";import"./useTransitionStatus-AQJM7ORl.js";import"./useAnimationFrame-DjtJ4hrV.js";import"./useOnMount-DED4UvvB.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-X1k4Gz3G.js";import"./useValueAsRef-5KZFP1tu.js";import"./useOpenChangeComplete-DprqEofd.js";import"./index-5uKgLwjo.js";import"./index-tgteNIpd.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-BXGsF3da.js";import"./RadioGroup-DkAL-USA.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-DmUMuBtn.js";import"./CompositeRoot-BdZVMoQt.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-D6dMjFm_.js";import"./CompositeItem-Cng758m0.js";import"./useCompositeItem-CPc3O8hi.js";import"./FieldItemContext-CTTPrk0G.js";import"./useAriaLabelledBy-CKevB6HD.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-B4564Drt.js";import"./radio-group-BKM_7OBH.js";/* empty css                 */import"./check-Ce7k_zFk.js";import"./circle-BUlGTS4y.js";import"./RadioIndicator-BFgl2-CU.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
