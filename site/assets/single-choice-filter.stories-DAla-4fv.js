import{j as i,r as m}from"./iframe-jmFQHutx.js";import{S as l,F as p}from"./single-choice-filter-DVprYb9D.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-BxuLz4xd.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-BzDg-wOm.js";import"./createLucideIcon-BLXKHNAn.js";import"./AccordionPanel-Dmqfa7S_.js";import"./useControlled-BkHtcEU_.js";import"./useIsoLayoutEffect-DxMMwgsQ.js";import"./useRenderElement-CODTPGFq.js";import"./CompositeList-DDOLSJx2.js";import"./useCompositeListItem-BnOp8J4K.js";import"./useBaseUiId-UPVEREkw.js";import"./reason-parts-C4xdeIMg.js";import"./useCollapsiblePanel-Bo9LB2rC.js";import"./useTransitionStatus-D-d_mqDE.js";import"./useAnimationFrame-B0kBdADZ.js";import"./useOnMount-BVhOm4G9.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-uj98EjGm.js";import"./useValueAsRef-_g8ywxdU.js";import"./useOpenChangeComplete-anrUjw-F.js";import"./index-UvRuwxXL.js";import"./index-0BKDRGN-.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-CKbX4LAa.js";import"./RadioGroup-IU7g7Amo.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-DXkXt9z3.js";import"./CompositeRoot-ByRWbQw0.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-e1VoS9gl.js";import"./CompositeItem-Cv4nWlsU.js";import"./useCompositeItem-D-CXo9sO.js";import"./FieldItemContext-zlQWQhrw.js";import"./useAriaLabelledBy-lAXOuVDy.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-MlLv9_v_.js";import"./radio-group-Bw4tMBTn.js";/* empty css                 */import"./check-diDaertG.js";import"./circle-CfnOG_vw.js";import"./RadioIndicator-CkYYoS_s.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
