import{j as i,r as m}from"./iframe-CSwKCiWt.js";import{S as l,F as p}from"./single-choice-filter-DT5lLeuK.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters--Rd8dAki.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-D9O_he5n.js";import"./createLucideIcon-BZC9mEID.js";import"./AccordionPanel-DwWxoPj6.js";import"./useControlled-DEupQxzl.js";import"./useIsoLayoutEffect-B70VYaf3.js";import"./useRenderElement-kaOlvAuP.js";import"./CompositeList-BVnyWW1g.js";import"./useCompositeListItem-BOwaGrVS.js";import"./useBaseUiId-DqpV9yvE.js";import"./reason-parts-Bq_EJ1Po.js";import"./useCollapsiblePanel-BmAL8QAf.js";import"./useTransitionStatus-6lOLz1jz.js";import"./useAnimationFrame-B7hURQGq.js";import"./useOnMount-CcmD3yUM.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-BnTMAoa1.js";import"./useValueAsRef-DL5quo_L.js";import"./useOpenChangeComplete-D_4hoioE.js";import"./index-DH6ral8c.js";import"./index-DkKPD0Qc.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-Dt-HHOtk.js";import"./RadioGroup-BFA5V6c_.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-BuVgqLxM.js";import"./CompositeRoot-Psgk_Xdj.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-DQIb4_vh.js";import"./CompositeItem-Cg-vKqYk.js";import"./useCompositeItem-CtTfvE4F.js";import"./FieldItemContext-BMXNzpkH.js";import"./useAriaLabelledBy-Dgl3k_Jz.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-CAb8i_Up.js";import"./radio-group-BQHePfPm.js";/* empty css                 */import"./check-CycDgzMV.js";import"./circle-BDibHs9K.js";import"./RadioIndicator-1i0MH20Y.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
