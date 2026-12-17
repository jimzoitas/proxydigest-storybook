import{j as i,r as m}from"./iframe-CcA-K3iZ.js";import{S as l,F as p}from"./single-choice-filter-2Bs9xilE.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-CiFt4Ok9.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-C3P-K806.js";import"./createLucideIcon-BhiiPzRF.js";import"./AccordionPanel-CibqUjk-.js";import"./useControlled-BXU857uv.js";import"./useIsoLayoutEffect-CF10qZhV.js";import"./useRenderElement-C62I_SIs.js";import"./CompositeList-DWAg5IMr.js";import"./useCompositeListItem-D56jN7p2.js";import"./useBaseUiId-CFXOoR-P.js";import"./reason-parts-4_3bomI6.js";import"./useCollapsiblePanel-_N0MPESy.js";import"./useTransitionStatus-C0--u-VL.js";import"./useAnimationFrame-kSzZBx6D.js";import"./useOnMount-BGZOLqa5.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-BlCfipDM.js";import"./useValueAsRef-DMQ7HHg1.js";import"./useOpenChangeComplete-Cp-mhT9A.js";import"./index-DuT9heG7.js";import"./index-DwlgoKe7.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-DgcuMSl5.js";import"./RadioGroup-BT8WizIt.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-CSkoAB1o.js";import"./CompositeRoot-hL2yFeui.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-DTgzKQjn.js";import"./CompositeItem-DEGlc1mA.js";import"./useCompositeItem-DbhrgGx8.js";import"./FieldItemContext-CotBqnCw.js";import"./useAriaLabelledBy-BbTSiCbf.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-CKhFOs2Z.js";import"./radio-group-BXvkS6vc.js";/* empty css                 */import"./check-BjpkNzvj.js";import"./circle-mGK-RhVx.js";import"./RadioIndicator-BciYMAIp.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
