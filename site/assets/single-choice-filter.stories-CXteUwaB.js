import{j as i,r as m}from"./iframe-XxF9dt-U.js";import{S as l,F as p}from"./single-choice-filter-D4u5D3sW.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-BBdaSl60.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-Cwr1Uyn3.js";import"./createLucideIcon-CJOPoxbb.js";import"./AccordionPanel-B-5Ru4Bp.js";import"./useControlled-D73q1_Pk.js";import"./useIsoLayoutEffect-C9hI8q6D.js";import"./useRenderElement-BpZaHMlo.js";import"./CompositeList-J8kb8GgO.js";import"./useCompositeListItem-CkWfwYrN.js";import"./useBaseUiId-e8JRI_Ie.js";import"./reason-parts-DHLvyp9G.js";import"./useCollapsiblePanel-IwZPKZhZ.js";import"./useTransitionStatus-DjaGd8wN.js";import"./useAnimationFrame-BXLZTBJy.js";import"./useOnMount-CNC2t8lt.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-S7T4Hso9.js";import"./useValueAsRef-B4eak_Um.js";import"./useOpenChangeComplete-Bntxk6g_.js";import"./index-DQFL-ofj.js";import"./index-i0oDW5Fb.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-eDY9yGZj.js";import"./RadioGroup-DGaiUBre.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-DVWvwep3.js";import"./CompositeRoot-D7PZ0R8I.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-CZz6ZfO6.js";import"./CompositeItem-BvTPbrB3.js";import"./useCompositeItem-DRMFgzaC.js";import"./FieldItemContext-CPY9sP5k.js";import"./useAriaLabelledBy-CeisPd6v.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-CyWjYTC8.js";import"./radio-group-SQfLNUy_.js";/* empty css                 */import"./check-DvMuDxo_.js";import"./circle-CswykwHN.js";import"./RadioIndicator-D_vGlB8D.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
