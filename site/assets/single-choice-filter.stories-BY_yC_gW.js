import{j as i,r as m}from"./iframe-BD2waNhn.js";import{S as l,F as p}from"./single-choice-filter-Dip-2vUw.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-DNBrgS5A.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-D_vV7Yo2.js";import"./createLucideIcon-PwXM0laG.js";import"./AccordionPanel-CKAytc-I.js";import"./useControlled-R0PMheR6.js";import"./useIsoLayoutEffect-C9C7UpMD.js";import"./useRenderElement--alhCZoI.js";import"./CompositeList-B_Jnmj1X.js";import"./useCompositeListItem-DQ3Mgrut.js";import"./useBaseUiId-DTlDAW_s.js";import"./reason-parts-3SJbOl0o.js";import"./useCollapsiblePanel-BsqT6db7.js";import"./useTransitionStatus-BaSC4M8s.js";import"./useAnimationFrame-wXGdSPdm.js";import"./useOnMount-iKa73IdU.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-BD5VG56h.js";import"./useValueAsRef-Bfi5QjcZ.js";import"./useOpenChangeComplete-BtHbyXY6.js";import"./index-B-BrVufA.js";import"./index-2jjsVgm-.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-PN3D1Buh.js";import"./RadioGroup-BLoJVBgY.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-BWiNw-lx.js";import"./CompositeRoot-Cn6sDA1K.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-D4Hxc89L.js";import"./CompositeItem-CjP9sIDX.js";import"./useCompositeItem-DYuz4hFv.js";import"./FieldItemContext-BpJsDXLE.js";import"./useAriaLabelledBy-DU2GJcqr.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-DRBKmUq5.js";import"./radio-group-B1VYEPlR.js";/* empty css                 */import"./check-BDHcU9q2.js";import"./circle-Dx1w17GF.js";import"./RadioIndicator-Dn-AquhP.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
