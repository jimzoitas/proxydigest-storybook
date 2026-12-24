import{j as i,r as m}from"./iframe-3L7_7LHR.js";import{S as l,F as p}from"./single-choice-filter-CKd-Mpu7.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-Dxr6adXD.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-BwNs3yZR.js";import"./createLucideIcon-CPNlauE0.js";import"./AccordionPanel-8H438YvZ.js";import"./useControlled-EFtJqViH.js";import"./useIsoLayoutEffect-Dj5i0e14.js";import"./useRenderElement-1Ny6Hd-v.js";import"./CompositeList-D3dR2NWp.js";import"./useCompositeListItem-DY3PREaK.js";import"./useBaseUiId-CihZpSfI.js";import"./reason-parts-D2VQPsGt.js";import"./useCollapsiblePanel-DNv9NqbY.js";import"./useTransitionStatus-BLBj3FMS.js";import"./useAnimationFrame-WAH6I_IQ.js";import"./useOnMount-y89t_ybK.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-f6eFu8_n.js";import"./useValueAsRef-ClI5Jyq8.js";import"./useOpenChangeComplete-B4KQrfmH.js";import"./index-COHnr3A7.js";import"./index-Iq1q-XVZ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-BYFWDpSg.js";import"./RadioGroup-BHTOU9gA.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-DSeuu2b4.js";import"./CompositeRoot-Bhw-FC7Z.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-Co71_NbG.js";import"./CompositeItem-D8qxg5Tp.js";import"./useCompositeItem-DEku3Sff.js";import"./FieldItemContext-CXsu2nNo.js";import"./useAriaLabelledBy-CIuLEV9i.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-t8MA0xVe.js";import"./radio-group-BmCNFt_d.js";/* empty css                 */import"./check-bTPhc19-.js";import"./circle-DC48JHS-.js";import"./RadioIndicator-Co8n0msm.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
