import{j as i,r as m}from"./iframe-bx1BQzm6.js";import{S as l,F as p}from"./single-choice-filter-1SIMqZOM.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-BUO6bE1_.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-UTN5wRwx.js";import"./createLucideIcon-B-QvU1tI.js";import"./AccordionPanel-Bx1sITjo.js";import"./useControlled-l_lzF0Fx.js";import"./useIsoLayoutEffect-9pcHsK5O.js";import"./useRenderElement-D0oljFZp.js";import"./CompositeList-CdeSN778.js";import"./useCompositeListItem-CCoFBI6s.js";import"./useBaseUiId-BMeNzec2.js";import"./reason-parts-Dnz53NAh.js";import"./useCollapsiblePanel-DjIoR6SD.js";import"./useTransitionStatus-Cj0FRuTx.js";import"./useAnimationFrame-Dz6uLpnZ.js";import"./useOnMount-C6B4gTt3.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-DYCiqA3v.js";import"./useValueAsRef-CNz25wvN.js";import"./useOpenChangeComplete-CdV3QwN4.js";import"./index-xTWx6iXD.js";import"./index-BxRpWlUK.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-Ba9Czrrh.js";import"./RadioIndicator-GWCmF9e6.js";import"./composite-DrRmP47D.js";import"./CompositeRoot-daFcnEfO.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-DwXBHn6f.js";import"./useSetFieldFocused-TNzBohPL.js";import"./useValueChanged-CQ-tgJpf.js";import"./visuallyHidden-BsIGJQ4u.js";import"./CompositeItem-BODk_jfD.js";import"./useCompositeItem-D5j10qeO.js";import"./FieldItemContext-DmJxk4j5.js";import"./useAriaLabelledBy-QWaiJhfj.js";import"./serializeValue-B8e3iXO-.js";import"./radio-group-CCyxib1I.js";/* empty css                 */import"./check-DosVc6EI.js";import"./circle-CFQFPP9r.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const me={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},a={},o={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};const pe=["Owner","RestoredSelection"];export{a as Owner,o as RestoredSelection,pe as __namedExportsOrder,me as default};
