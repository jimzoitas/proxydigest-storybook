import{j as i,r as m}from"./iframe-D0xNt0SJ.js";import{S as l,F as p}from"./single-choice-filter-D-m-ksmd.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-Cgitjew2.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-mC8WV0Wx.js";import"./createLucideIcon-3e0SK1Ft.js";import"./AccordionPanel-DDabQDgh.js";import"./useControlled-D1ay0L6N.js";import"./useIsoLayoutEffect-C9Op6ngM.js";import"./useRenderElement-D9GLNK89.js";import"./CompositeList-CzX4kEZg.js";import"./useCompositeListItem-DO1jXbv6.js";import"./useBaseUiId-D16seD9D.js";import"./reason-parts-DmjD0NLx.js";import"./useCollapsiblePanel-CzBw4dGv.js";import"./useTransitionStatus-CsnvVUWz.js";import"./useAnimationFrame-CocdTabW.js";import"./useOnMount-CfbaswBk.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-BxdbtGE3.js";import"./useValueAsRef-B-6A0nWU.js";import"./useOpenChangeComplete-BmQXlqEK.js";import"./index-DDD7mMC-.js";import"./index-Cy9N1Age.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-CT0PrBrU.js";import"./RadioGroup-Copi7GCs.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-D-zhXdCj.js";import"./CompositeRoot-CzeBNk9D.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-BlAZe7wD.js";import"./CompositeItem-kOXETzhi.js";import"./useCompositeItem-DXdF1p1t.js";import"./FieldItemContext-C1LBCMi9.js";import"./useAriaLabelledBy-B4YO08kV.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-C1GUkxA2.js";import"./radio-group-ujckuIqg.js";/* empty css                 */import"./check-C5MSZVn7.js";import"./circle-D2jUNkkb.js";import"./RadioIndicator-O3DmQ3Pc.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
