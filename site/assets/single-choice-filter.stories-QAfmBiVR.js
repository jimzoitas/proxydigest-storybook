import{j as i,r as m}from"./iframe-K1R4CZVx.js";import{S as l,F as p}from"./single-choice-filter-CcO6D5eJ.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-D1zD1607.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-BJ-pexiZ.js";import"./createLucideIcon-DRdgpoQP.js";import"./AccordionPanel-A3WPQEDO.js";import"./useControlled-0FZp_6kT.js";import"./useIsoLayoutEffect-Ui0tavza.js";import"./useRenderElement-BopUc8DD.js";import"./CompositeList-DW5fDfls.js";import"./useCompositeListItem-DConrr6K.js";import"./useBaseUiId-D75qQ82V.js";import"./reason-parts-D8LWbB_E.js";import"./useCollapsiblePanel-bWAhXreN.js";import"./useTransitionStatus-DRYyZ2Ur.js";import"./useAnimationFrame-D2IQmd1c.js";import"./useOnMount-BUqiGc4H.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-BP4C7i29.js";import"./useValueAsRef-Dxr83XH1.js";import"./useOpenChangeComplete-C4KXyQrK.js";import"./index-CT-DsFpN.js";import"./index-BoTPHO1j.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-BPGCWeRx.js";import"./RadioGroup-CnYFlmiq.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-CjlYDFNE.js";import"./CompositeRoot-DZqI046U.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-DqzhWl7E.js";import"./CompositeItem-BH12qkqu.js";import"./useCompositeItem-B8JQ4wFa.js";import"./FieldItemContext-DuIa4rdx.js";import"./useAriaLabelledBy-6mIXDGOK.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BcrdzY64.js";import"./radio-group-CJzhqHbz.js";/* empty css                 */import"./check-DI-BZSO8.js";import"./circle-Bf9coVai.js";import"./RadioIndicator-B85NnDRt.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
