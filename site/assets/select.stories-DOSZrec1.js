import{j as e,r as y}from"./iframe-BoFvwZ_z.js";import{S as x,a as b,b as j,c as P,e as O,f as I,d as s,g as T,h as W}from"./select-x81rR7ZU.js";import{i as F}from"./input-sizes-Ca1GUdUz.js";import{P as B,b as D,a as E}from"./popover-B2QT1FFE.js";import{I as N}from"./icon-A2oeG5mR.js";import{C as R}from"./chevron-down-gOnvCANw.js";import{B as U}from"./button-CGPoJrmL.js";import{S as $}from"./sparkles-0QZTPcLa.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./floating-BNEmHnI0.js";import"./check-Dy51aUtB.js";import"./createLucideIcon-w4K3RC7v.js";import"./SelectSeparator-ho02l2Bl.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useRenderElement-BlTF8QMs.js";import"./ListboxSeparator-BWkWErrc.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./reason-parts-BrnBRUwd.js";import"./useIsoLayoutEffect-D9PLWPfG.js";import"./FloatingRootStore-BGnDm86T.js";import"./useOpenChangeComplete-JHrhsJtC.js";import"./index-qocHUfK2.js";import"./index-C2Vl5HY8.js";import"./useAnimationFrame-S666-2mt.js";import"./useOnMount-Yhc9111a.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-DKArfAZy.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CgJka2z7.js";import"./with-selector-DjCCC1Jc.js";import"./useTimeout-CgmL7EOZ.js";import"./useTransitionStatus-p027k2SE.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BMcCD8Hy.js";import"./useValueAsRef-CX3BV7-N.js";import"./useSetFieldFocused-BcB8nATV.js";import"./useBaseUiId-Ban0aTrJ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./getPseudoElementBounds-dP1JILtq.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-DA2Ri49U.js";import"./useOpenInteractionType-CY0wWaJp.js";import"./useTypeahead-CsTk4GVg.js";import"./useButton-BIpOFsOv.js";import"./inertValue-CaaieSYX.js";import"./CompositeList-DQPfbZ5x.js";import"./useCompositeListItem-DgMAAj7P.js";import"./usePositioner-Cd59otKf.js";import"./DirectionContext-BF8gwR1H.js";import"./useAnchoredPopupScrollLock-wLolPHmy.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-BLLYRHFw.js";import"./composite-DrRmP47D.js";import"./CSPContext-V99PX1w2.js";import"./PopoverPopup-CA2hBqFp.js";import"./store-BSZ0lvNb.js";import"./useTriggerFocusGuards-D66S1Kb_.js";import"./safePolygon-CGEchP5e.js";import"./usePopupHandleStore-DGOw_r75.js";import"./useTriggerSwitchTransition-Crk-514w.js";import"./loader-circle-u0UeDO1d.js";import"./sparkle-DrKzqWE4.js";import"./plus-C2mY5nsH.js";import"./indicator-CX1O0tZB.js";import"./Button-BLatih9R.js";const G=[{value:"apple",label:"Apple",description:"Crisp and sweet"},{value:"banana",label:"Banana",description:"Soft, high in potassium"},{value:"cherry",label:"Cherry",description:"Small stone fruit"},{value:"grape",label:"Grape",description:"Grows in bunches"},{value:"pear",label:"Pear",description:"Juicy, grainy flesh"}],q=[{value:"long",label:"Organic cold-pressed extra virgin olive oil from a single estate, harvested early in the season"},...Array.from({length:39},(r,a)=>({value:`ingredient-${a+1}`,label:`Ingredient ${a+1}`}))];function w({size:r,inset:a,itemSize:n,label:o="Ingredient",appearance:l,disabled:t,invalid:z,placeholder:A,defaultOpen:L,options:C,withDescriptions:V=!1}){const k=l==="ai-workspace";return e.jsx("div",{className:"pf-select-story-frame",children:e.jsx("div",{className:"pf-select-story-field",children:e.jsxs(x,{items:C,disabled:t,defaultOpen:L,defaultValue:null,children:[e.jsx(b,{"aria-label":o,size:r,inset:a,appearance:l,leadingIcon:k?e.jsx($,{}):void 0,showIndicator:!k,"aria-invalid":z||void 0,children:e.jsx(j,{placeholder:A})}),e.jsx(P,{children:C.map(i=>e.jsx(s,{size:n,value:i.value,description:V?i.description:void 0,children:i.label},i.value))})]})})})}const ir={title:"Design System Package/Select",parameters:{layout:"fullscreen"},args:{size:"medium",inset:"default",itemSize:"default",appearance:"default",disabled:!1,invalid:!1,placeholder:"Pick a fruit",defaultOpen:!1,options:G},argTypes:{size:{control:"inline-radio",options:F},appearance:{control:"inline-radio",options:["default","ai","ai-workspace"]},inset:{control:"inline-radio",options:["default","compact"],if:{arg:"appearance",eq:"default"}},itemSize:{control:"inline-radio",options:["default","xsmall"]},disabled:{control:"boolean"},invalid:{control:"boolean"},placeholder:{control:"text"},defaultOpen:{table:{disable:!0}},options:{table:{disable:!0}}},render:r=>e.jsx(w,{...r})},p={},c={args:{size:"small",inset:"compact",itemSize:"xsmall",label:"Unit",placeholder:"Pick a unit",options:[{value:"g",label:"g"},{value:"kg",label:"kg"}]}},m={args:{defaultOpen:!0}},d={args:{appearance:"ai",size:"small",placeholder:"Agent"}},u={args:{appearance:"ai-workspace",size:"small",placeholder:"Agent"}},g={args:{defaultOpen:!0},render:r=>e.jsx(w,{...r,withDescriptions:!0})},h={args:{defaultOpen:!0,options:q,placeholder:"Pick one"}},S={render:({size:r})=>e.jsx("div",{className:"pf-select-story-frame",children:e.jsx("div",{className:"pf-select-story-field",children:e.jsxs(x,{defaultOpen:!0,defaultValue:"apple",items:G,children:[e.jsx(b,{"aria-label":"Ingredient",size:r,children:e.jsx(j,{})}),e.jsxs(P,{children:[e.jsxs(O,{children:[e.jsx(I,{children:"Fruit"}),e.jsx(s,{value:"apple",children:"Apple"}),e.jsx(s,{value:"pear",children:"Pear"})]}),e.jsx(T,{}),e.jsxs(O,{children:[e.jsx(I,{children:"Berries"}),e.jsx(s,{value:"cherry",children:"Cherry"}),e.jsx(s,{value:"grape",disabled:!0,children:"Grape"})]})]})]})})})},f={render:function(){const[a,n]=y.useState(!1),[o,l]=y.useState("Viewer");return e.jsxs(B,{open:a,onOpenChange:n,children:[e.jsxs(D,{render:e.jsx(W,{"aria-label":`Role: ${o}`}),children:[e.jsx("span",{children:o}),e.jsx(N,{size:"small",tone:"muted",children:e.jsx(R,{})})]}),e.jsx(E,{"aria-label":"Choose a role",layout:"picker",align:"start",children:["Viewer","Editor"].map(t=>e.jsx(U,{emphasis:"ghost",fullWidth:!0,align:"start","aria-pressed":t===o,onClick:()=>{l(t),n(!1)},children:t},t))})]})}},v={parameters:{docs:{description:{story:"Compact caps the popup at the input group’s compact measure and respects the available space above or below the trigger."}}},render:()=>e.jsxs(x,{defaultOpen:!0,children:[e.jsx(b,{"aria-label":"Physical state",children:e.jsx(j,{placeholder:"Choose a state"})}),e.jsx(P,{maxHeight:"compact",children:["Liquid","Paste","Powder","Granules","Flakes","Gel","Foam","Solid","Other"].map(r=>e.jsx(s,{value:r,children:r},r))})]})};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    size: "small",
    inset: "compact",
    itemSize: "xsmall",
    label: "Unit",
    placeholder: "Pick a unit",
    options: [{
      value: "g",
      label: "g"
    }, {
      value: "kg",
      label: "kg"
    }]
  }
}`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true
  }
}`,...m.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "ai",
    size: "small",
    placeholder: "Agent"
  }
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "ai-workspace",
    size: "small",
    placeholder: "Agent"
  }
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true
  },
  render: args => <ExampleSelect {...args} withDescriptions />
}`,...g.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true,
    options: longList,
    placeholder: "Pick one"
  }
}`,...h.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: ({
    size
  }) => <div className="pf-select-story-frame">
      <div className="pf-select-story-field">
        <Select defaultOpen defaultValue="apple" items={fruits}>
          <SelectTrigger aria-label="Ingredient" size={size}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectGroupLabel>Fruit</SelectGroupLabel>
              <SelectItem value="apple">Apple</SelectItem>
              <SelectItem value="pear">Pear</SelectItem>
            </SelectGroup>
            <SelectSeparator />
            <SelectGroup>
              <SelectGroupLabel>Berries</SelectGroupLabel>
              <SelectItem value="cherry">Cherry</SelectItem>
              <SelectItem value="grape" disabled>
                Grape
              </SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
    </div>
}`,...S.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: function RolePicker() {
    const [open, setOpen] = useState(false);
    const [value, setValue] = useState("Viewer");
    return <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger render={<SelectionFieldTrigger aria-label={\`Role: \${value}\`} />}>
          <span>{value}</span>
          <Icon size="small" tone="muted">
            <ChevronDown />
          </Icon>
        </PopoverTrigger>
        <PopoverContent aria-label="Choose a role" layout="picker" align="start">
          {["Viewer", "Editor"].map(role => <Button key={role} emphasis="ghost" fullWidth align="start" aria-pressed={role === value} onClick={() => {
          setValue(role);
          setOpen(false);
        }}>
              {role}
            </Button>)}
        </PopoverContent>
      </Popover>;
  }
}`,...f.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Compact caps the popup at the input group’s compact measure and respects the available space above or below the trigger."
      }
    }
  },
  render: () => <Select defaultOpen>
      <SelectTrigger aria-label="Physical state">
        <SelectValue placeholder="Choose a state" />
      </SelectTrigger>
      <SelectContent maxHeight="compact">
        {["Liquid", "Paste", "Powder", "Granules", "Flakes", "Gel", "Foam", "Solid", "Other"].map(state => <SelectItem key={state} value={state}>
            {state}
          </SelectItem>)}
      </SelectContent>
    </Select>
}`,...v.parameters?.docs?.source}}};const pr=["Playground","CompactUnits","Open","AiAppearance","AiWorkspaceAppearance","WithDescription","LongList","WithGroups","CustomPicker","CompactPopup"];export{d as AiAppearance,u as AiWorkspaceAppearance,v as CompactPopup,c as CompactUnits,f as CustomPicker,h as LongList,m as Open,p as Playground,g as WithDescription,S as WithGroups,pr as __namedExportsOrder,ir as default};
