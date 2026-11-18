import{d as z,j as e,r as p}from"./iframe-DtSphGVc.js";import{D as S,a as j,b as B,e as R,c as s,d as D,f as K,g as N,h as E,i as C,j as I,k as A,l as Y,m as J,n as Q}from"./dropdown-menu-A5VXVQeg.js";import{B as T}from"./button-fZ8R-AvC.js";import{M as X}from"./catalog.examples-DgTkKg0o.js";import{F as H}from"./file-text-Cb9p1QMF.js";import{L as Z}from"./layout-grid-CQrT_DYc.js";import{E as $}from"./eye-B-YwNXuz.js";import"./preload-helper-PPVm8Dsz.js";import"./menu-DdGXGi9E.js";import"./Separator-zO4vqkbE.js";import"./stringifyLocale-BMPUsiav.js";import"./input-DyU61ZsC.js";import"./chevron-right-BQGQi5Mt.js";import"./circle-Vcizducv.js";import"./Indicator-Bp04mC6S.js";import"./loader-circle-CKvt71yS.js";import"./textarea-BpsJnVJj.js";import"./label-DGVYlsMJ.js";import"./checkbox-DKGlpd5l.js";import"./minus-BGao5gPV.js";import"./radio-group-CaS_v-G2.js";import"./slider-Dga7srkC.js";import"./card-Cr4V98kL.js";import"./badge-DMHfI2ir.js";import"./alert-BANXDBwS.js";import"./avatar-Pop3EMXF.js";import"./separator-BwdFwkiw.js";import"./skeleton-DVv_kbQS.js";import"./progress-QM9HUDHE.js";import"./tabs-BIq0wmW4.js";import"./accordion-DVah6sD4.js";import"./accordion-DNPPG7Rv.js";import"./useCollapsiblePanel-DXBRTza6.js";import"./collapsible-BSLT47gP.js";import"./dialog-BC8ikXUj.js";import"./overlay-dialog-C1iZUqKV.js";import"./sheet-XDjP6Zxs.js";import"./alert-dialog-DsvSV-1c.js";import"./hover-card-NRVlLetE.js";import"./context-menu-CHn8BPMZ.js";import"./calendar-Di89Foh6.js";import"./chevron-left-CEfN2o5r.js";import"./resizable-dSlb91lb.js";import"./use-mobile-1tRm5BE4.js";import"./grip-vertical-RluI_O8_.js";import"./table-CdzGNTCA.js";import"./search-field-DZVst60G.js";import"./index.module-DhLSCc3a.js";const ee=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}],["path",{d:"M14 4h7",key:"3xa0d5"}],["path",{d:"M14 9h7",key:"1icrd9"}],["path",{d:"M14 15h7",key:"1mj8o2"}],["path",{d:"M14 20h7",key:"11slyb"}]],ne=z("layout-list",ee),{expect:r,userEvent:o,within:c}=__STORYBOOK_MODULE_TEST__;function te({layout:a,showIcons:t,searchable:n}){const i=e.jsxs(e.Fragment,{children:[e.jsxs(s,{children:[t&&e.jsx(H,{}),"View recipe"]}),e.jsxs(s,{children:[t&&e.jsx($,{}),"Show details"]}),e.jsx(s,{disabled:!0,children:"Unavailable action"})]}),d=e.jsxs(C,{children:[e.jsx(I,{children:"Related actions"}),e.jsx(A,{layout:a,children:n?e.jsxs(e.Fragment,{children:[e.jsx(J,{"aria-label":"Search actions",placeholder:"Search actions"}),e.jsx(Q,{children:i})]}):i})]});return n?e.jsx(Y,{children:d}):d}const Xe={title:"Components/Menus/Dropdown menu",id:"components-triggers-dropdown-menu",component:S,tags:["autodocs"],parameters:{layout:"padded",controls:{include:["modal","side","align","layout","Headers","Separators","Icons","Disabled item","Checkbox","Checked","Radio group","Selected view","Submenu","Submenu layout","Searchable submenu"]},docs:{description:{component:"Action menu with item, checkbox, radio and submenu composition. Content owns side/align and layout. Content and SubContent default to layout=content; layout=wide provides a tokenized 320px width and maximum height bounded by available viewport space, with internal scrolling and unchanged item defaults. Use wide for longer prompts or searchable result menus; root modal controls focus isolation. onSelect belongs to items, onCheckedChange to checkbox items. The Overview playground toggles headers, separators, icons, disabled rows, checkbox/radio sections and submenus; checked/view controls set the initial selection and clicks remain interactive. A searchable submenu composes DropdownMenuFilterProvider, DropdownMenuInput (shared Input presentation) and DropdownMenuList. Built-in filtering uses item text; pass filter=null with controlled value/onValueChange for server-filtered results. Input and arrow/Enter/Escape navigation retain the shared menu behavior. Requests and permissions remain host-owned. Menu-owned group tokens preserve the existing item, submenu, checked and disabled treatments."}}},render:function({side:t,align:n,layout:i,showHeaders:d,showSeparators:k,showIcons:m,showDisabledItem:V,showCheckbox:L,checked:x,showRadio:F,view:v,showSubmenu:_,submenuLayout:O,searchableSubmenu:U,...G}){const[P,f]=p.useState(x),[q,M]=p.useState(v);return p.useEffect(()=>f(x),[x]),p.useEffect(()=>M(v),[v]),e.jsxs(S,{...G,children:[e.jsx(j,{asChild:!0,children:e.jsx(T,{variant:"outline",children:"Actions"})}),e.jsxs(B,{side:t,align:n,layout:i,children:[d&&e.jsx(R,{children:"Recipe actions"}),e.jsxs(s,{children:[m&&e.jsx(H,{}),"View recipe"]}),k&&e.jsx(D,{}),L&&e.jsx(K,{checked:P,onCheckedChange:f,children:"Show details"}),F&&e.jsxs(N,{value:q,onValueChange:W=>M(W),children:[d&&e.jsx(R,{children:"View"}),e.jsxs(E,{value:"list",children:[m&&e.jsx(ne,{}),"List"]}),e.jsxs(E,{value:"grid",children:[m&&e.jsx(Z,{}),"Grid"]})]}),V&&e.jsx(s,{disabled:!0,children:"Unavailable action"}),_&&e.jsxs(e.Fragment,{children:[k&&e.jsx(D,{}),e.jsx(te,{layout:O,showIcons:m,searchable:U})]})]})]})},args:{modal:!0,side:"bottom",align:"start",layout:"content",showHeaders:!0,showSeparators:!0,showIcons:!1,showDisabledItem:!0,showCheckbox:!0,checked:!0,showRadio:!0,view:"list",showSubmenu:!0,submenuLayout:"content",searchableSubmenu:!1},argTypes:{layout:{control:"inline-radio",options:["content","wide"]},modal:{control:"boolean"},side:{control:"select",options:["top","right","bottom","left"]},align:{control:"select",options:["start","center","end"]},showHeaders:{name:"Headers",control:"boolean"},showSeparators:{name:"Separators",control:"boolean"},showIcons:{name:"Icons",control:"boolean"},showDisabledItem:{name:"Disabled item",control:"boolean"},showCheckbox:{name:"Checkbox",control:"boolean"},checked:{name:"Checked",control:"boolean",if:{arg:"showCheckbox"}},showRadio:{name:"Radio group",control:"boolean"},view:{name:"Selected view",control:"inline-radio",options:["list","grid"],if:{arg:"showRadio"}},showSubmenu:{name:"Submenu",control:"boolean"},submenuLayout:{name:"Submenu layout",control:"inline-radio",options:["content","wide"],if:{arg:"showSubmenu"}},searchableSubmenu:{name:"Searchable submenu",control:"boolean",if:{arg:"showSubmenu"}}}},w={},b={...X},h={play:async({canvasElement:a})=>{const t=c(a).getByRole("button",{name:"Actions"});await o.click(t);const n=c(document.body);await o.click(await n.findByRole("menuitemcheckbox",{name:"Show details"})),await o.click(t),await r(await n.findByRole("menuitemcheckbox",{name:"Show details"})).toHaveAttribute("aria-checked","false"),await o.keyboard("{Escape}")}},u={args:{layout:"wide"},render:({modal:a,side:t,align:n,layout:i})=>e.jsxs(S,{modal:a,children:[e.jsx(j,{asChild:!0,children:e.jsx(T,{variant:"outline",children:"Actions"})}),e.jsx(B,{side:t,align:n,layout:i,children:e.jsxs(C,{children:[e.jsx(I,{children:"Related actions"}),e.jsxs(A,{layout:i,children:[e.jsx(s,{children:"View recipe"}),e.jsx(s,{children:"Show details"}),e.jsx(s,{disabled:!0,children:"Unavailable action"})]})]})})]}),play:async({canvasElement:a})=>{const t=c(a).getByRole("button",{name:"Actions"}),n=c(document.body);await o.click(t);const i=await n.findByRole("menuitem",{name:"Related actions"});await r(i.closest("[role=menu]")).toHaveClass("pf-menu-content--wide"),await o.click(i);const d=await n.findByRole("menuitem",{name:"View recipe"});await r(d.closest("[role=menu]")).toHaveClass("pf-menu-content--wide"),await o.keyboard("{Escape}"),await r(t).toHaveFocus()}},y={args:{showIcons:!0,submenuLayout:"wide",searchableSubmenu:!0},play:async({canvasElement:a})=>{const t=c(a).getByRole("button",{name:"Actions"}),n=c(document.body);await o.click(t),await o.click(await n.findByRole("menuitem",{name:"Related actions"}));const i=await n.findByRole("searchbox",{name:"Search actions"});await o.type(i,"details"),await r(await n.findByRole("menuitem",{name:"Show details"})).toBeVisible(),await o.keyboard("{ArrowDown}{Enter}"),await r(n.queryByRole("menu")).not.toBeInTheDocument(),await r(t).toHaveFocus()}},g={args:{showIcons:!0},play:async({canvasElement:a})=>{const t=c(a).getByRole("button",{name:"Actions"}),n=c(document.body);await o.click(t),await r(await n.findByText("Recipe actions")).toBeVisible(),await r(n.getByRole("menuitem",{name:"Unavailable action"})).toHaveAttribute("aria-disabled","true"),await o.click(n.getByRole("menuitemradio",{name:"Grid"})),await o.click(t),await r(await n.findByRole("menuitemradio",{name:"Grid"})).toHaveAttribute("aria-checked","true"),await o.keyboard("{Escape}")}},l={args:{defaultOpen:!0,layout:"wide",showIcons:!0}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:"{}",...w.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  ...Menus
}`,...b.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const trigger = within(canvasElement).getByRole("button", {
      name: "Actions"
    });
    await userEvent.click(trigger);
    const body = within(document.body);
    await userEvent.click(await body.findByRole("menuitemcheckbox", {
      name: "Show details"
    }));
    await userEvent.click(trigger);
    await expect(await body.findByRole("menuitemcheckbox", {
      name: "Show details"
    })).toHaveAttribute("aria-checked", "false");
    await userEvent.keyboard("{Escape}");
  }
}`,...h.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    layout: "wide"
  },
  render: ({
    modal,
    side,
    align,
    layout
  }) => <DropdownMenu modal={modal}>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Actions</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent side={side} align={align} layout={layout}>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>Related actions</DropdownMenuSubTrigger>
          <DropdownMenuSubContent layout={layout}>
            <DropdownMenuItem>View recipe</DropdownMenuItem>
            <DropdownMenuItem>Show details</DropdownMenuItem>
            <DropdownMenuItem disabled>Unavailable action</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
      </DropdownMenuContent>
    </DropdownMenu>,
  play: async ({
    canvasElement
  }) => {
    const trigger = within(canvasElement).getByRole("button", {
      name: "Actions"
    });
    const body = within(document.body);
    await userEvent.click(trigger);
    const submenu = await body.findByRole("menuitem", {
      name: "Related actions"
    });
    await expect(submenu.closest("[role=menu]")).toHaveClass("pf-menu-content--wide");
    await userEvent.click(submenu);
    const item = await body.findByRole("menuitem", {
      name: "View recipe"
    });
    await expect(item.closest("[role=menu]")).toHaveClass("pf-menu-content--wide");
    await userEvent.keyboard("{Escape}");
    await expect(trigger).toHaveFocus();
  }
}`,...u.parameters?.docs?.source},description:{story:"Both popups use the same public layout contract and default menu items.",...u.parameters?.docs?.description}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    showIcons: true,
    submenuLayout: "wide",
    searchableSubmenu: true
  },
  play: async ({
    canvasElement
  }) => {
    const trigger = within(canvasElement).getByRole("button", {
      name: "Actions"
    });
    const body = within(document.body);
    await userEvent.click(trigger);
    await userEvent.click(await body.findByRole("menuitem", {
      name: "Related actions"
    }));
    const search = await body.findByRole("searchbox", {
      name: "Search actions"
    });
    await userEvent.type(search, "details");
    await expect(await body.findByRole("menuitem", {
      name: "Show details"
    })).toBeVisible();
    await userEvent.keyboard("{ArrowDown}{Enter}");
    await expect(body.queryByRole("menu")).not.toBeInTheDocument();
    await expect(trigger).toHaveFocus();
  }
}`,...y.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    showIcons: true
  },
  play: async ({
    canvasElement
  }) => {
    const trigger = within(canvasElement).getByRole("button", {
      name: "Actions"
    });
    const body = within(document.body);
    await userEvent.click(trigger);
    await expect(await body.findByText("Recipe actions")).toBeVisible();
    await expect(body.getByRole("menuitem", {
      name: "Unavailable action"
    })).toHaveAttribute("aria-disabled", "true");
    await userEvent.click(body.getByRole("menuitemradio", {
      name: "Grid"
    }));
    await userEvent.click(trigger);
    await expect(await body.findByRole("menuitemradio", {
      name: "Grid"
    })).toHaveAttribute("aria-checked", "true");
    await userEvent.keyboard("{Escape}");
  }
}`,...g.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true,
    layout: "wide",
    showIcons: true
  }
}`,...l.parameters?.docs?.source},description:{story:"Open without autoplay so shared menu parts remain inspectable in Anatomy.",...l.parameters?.docs?.description}}};const Ze=["Playground","ExistingExample","ToggleMenuSetting","WideSubmenu","SearchableSubmenu","ChooseMenuView","Anatomy"];export{l as Anatomy,g as ChooseMenuView,b as ExistingExample,w as Playground,y as SearchableSubmenu,h as ToggleMenuSetting,u as WideSubmenu,Ze as __namedExportsOrder,Xe as default};
