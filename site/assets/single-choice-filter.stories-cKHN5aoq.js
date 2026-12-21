import{j as i,r as m}from"./iframe-AF4kJqu_.js";import{S as l,F as p}from"./single-choice-filter-xaHQDCO6.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-2dlLS8oj.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-Cvp3LcN9.js";import"./createLucideIcon-7ofEo0Wx.js";import"./AccordionPanel-CEtE1XGK.js";import"./useControlled-D4aOkrKb.js";import"./useIsoLayoutEffect-DQ0nsoyW.js";import"./useRenderElement-CePFMshw.js";import"./CompositeList-RW2QXq7U.js";import"./useCompositeListItem-BXcbchSc.js";import"./useBaseUiId-D0trDaS2.js";import"./reason-parts-DrmVkHel.js";import"./useCollapsiblePanel-Dplu5G7E.js";import"./useTransitionStatus-B3tct9_w.js";import"./useAnimationFrame-Dok3afgw.js";import"./useOnMount-BozFzCOn.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-cIPUXDOr.js";import"./useValueAsRef-BmRHuvwe.js";import"./useOpenChangeComplete-BRS0_6A_.js";import"./index-C6pATyET.js";import"./index-DgB5QacE.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-CdyLbwzB.js";import"./RadioGroup-pC_vYTRt.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-r6g2nYHp.js";import"./CompositeRoot-B-Agej8M.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-BZ2gYeFV.js";import"./CompositeItem-Cq8zS8b2.js";import"./useCompositeItem-aT-Wcpkm.js";import"./FieldItemContext-DhB7nUqA.js";import"./useAriaLabelledBy-BpALfKTw.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-D2tqD1QZ.js";import"./radio-group-D6Lsvn20.js";/* empty css                 */import"./check-tb1J-awb.js";import"./circle-BOC_Ds2A.js";import"./RadioIndicator-Cgz5PnMK.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
